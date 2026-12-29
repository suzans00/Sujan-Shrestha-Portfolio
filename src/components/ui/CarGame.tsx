import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play, RotateCcw } from 'lucide-react';

/**
 * The car game from gamecar.cpp, redrawn on a canvas.
 * Lane positions, block positions, step size, score and finish line are the original numbers.
 */
const HEIGHT = 700;
const LANE = 300;
const STEP = 8; // the original adds 8 to `i` on every frame
const FRAME = 1000 / 40;
const FINISH = 3400;
// Top edge of each block when i = 0. Blocks alternate between the right and the left lane.
const BLOCKS = [300, 0, -300, -600, -900, -1200, -1450, -1700, -1950, -2200, -2450, -2700];
const ROADS = [
  { left: 300, carX: 420, colour: '#67e8f9', name: 'Player 1' },
  { left: 900, carX: 1020, colour: '#c4b5fd', name: 'Player 2' },
];

interface Road { left: number; carX: number; colour: string; name: string }
interface Game { i: number; right: number[]; lean: number[]; crashed: number | null }
type Phase = 'ready' | 'playing' | 'crashed' | 'finished';

const fresh = (): Game => ({ i: 0, right: [0, 0], lean: [0, 0], crashed: null });
const blockX = (road: Road, n: number) => road.left + (n % 2 === 0 ? 410 : 110);

// The original tests the four corners of the car, at y 600 and 690.
function hits(road: Road, right: number, i: number) {
  const x = road.carX + right * LANE;
  return BLOCKS.some((y, n) => {
    const bx = blockX(road, n);
    return x < bx + 80 && x + 60 > bx && y + i <= 690 && y + i + 100 >= 600;
  });
}

function draw(ctx: CanvasRenderingContext2D, w: number, h: number, game: Game, players: number) {
  const roads = ROADS.slice(0, players);
  const x0 = 270;
  const span = roads[roads.length - 1].left + 600 + 30 - x0;
  const k = Math.min(w / span, h / HEIGHT);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#080b12';
  ctx.fillRect(0, 0, w, h);
  ctx.setTransform(k, 0, 0, k, (w - span * k) / 2 - x0 * k, (h - HEIGHT * k) / 2);

  ctx.beginPath();
  ctx.rect(x0, 0, span, HEIGHT);
  ctx.save();
  ctx.clip();
  roads.forEach((road, p) => {
    ctx.fillStyle = '#111827';
    ctx.fillRect(road.left, 0, 600, HEIGHT);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (const x of [road.left, road.left + 600]) { ctx.moveTo(x, 0); ctx.lineTo(x, HEIGHT); }
    ctx.stroke();
    ctx.setLineDash([46, 34]);
    ctx.lineDashOffset = -game.i;
    ctx.beginPath();
    ctx.moveTo(road.left + 300, 0);
    ctx.lineTo(road.left + 300, HEIGHT);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#3b82f6';
    BLOCKS.forEach((y, n) => { if (y + game.i > -110 && y + game.i < HEIGHT) ctx.fillRect(blockX(road, n), y + game.i, 80, 100); });

    const x = road.carX + game.lean[p] * LANE;
    ctx.strokeStyle = game.crashed === p ? '#f87171' : road.colour;
    ctx.lineWidth = 5;
    ctx.strokeRect(x, 600, 60, 90);
    for (const [cx, cy] of [[x, 690], [x, 600], [x + 60, 690], [x + 60, 600]]) {
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.stroke();
    }
  });
  ctx.restore();
}

export default function CarGame() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const game = useRef<Game>(fresh());
  const [players, setPlayers] = useState(1);
  const [phase, setPhase] = useState<Phase>('ready');
  const [score, setScore] = useState(0);
  const [loser, setLoser] = useState(0);

  const paint = useCallback(() => {
    const el = canvas.current;
    if (!el) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(el.clientWidth * dpr);
    const h = Math.round(el.clientHeight * dpr);
    if (!w) return;
    if (el.width !== w || el.height !== h) { el.width = w; el.height = h; }
    draw(el.getContext('2d')!, w, h, game.current, players);
  }, [players]);

  const start = () => {
    game.current = fresh();
    setScore(0);
    setPhase('playing');
    canvas.current!.focus({ preventScroll: true });
    canvas.current!.scrollIntoView({ block: 'center' });
  };

  const steer = useCallback((player: number, right: number) => { game.current.right[player] = right ? 1 : 0; }, []);

  useEffect(() => {
    paint();
    const watch = new ResizeObserver(paint);
    watch.observe(canvas.current!);
    return () => watch.disconnect();
  }, [paint, phase]);

  useEffect(() => {
    if (phase !== 'playing') return undefined;
    let raf = 0;
    let last = performance.now();
    let owed = 0;
    const loop = (now: number) => {
      owed = Math.min(owed + now - last, 100);
      last = now;
      const g = game.current;
      while (owed >= FRAME) {
        owed -= FRAME;
        g.i += STEP;
        for (let p = 0; p < players; p++) {
          if (hits(ROADS[p], g.right[p], g.i)) {
            g.crashed = p;
            g.lean = [...g.right];
            setLoser(p);
            setScore(Math.floor(g.i / 10));
            setPhase('crashed');
            return;
          }
        }
        if (g.i > FINISH) {
          setScore(Math.floor(FINISH / 10));
          setPhase('finished');
          return;
        }
      }
      g.lean = g.lean.map((v, p) => v + (g.right[p] - v) * 0.45);
      setScore(Math.floor(g.i / 10));
      paint();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [phase, players, paint]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (phase !== 'playing') return;
      const key = e.key.toLowerCase();
      const arrow = ({ arrowleft: 0, arrowright: 1 } as Record<string, number>)[key];
      const letter = ({ a: 0, d: 1 } as Record<string, number>)[key];
      if (arrow === undefined && letter === undefined) return;
      e.preventDefault();
      if (letter !== undefined) steer(0, letter);
      else steer(players === 2 ? 1 : 0, arrow!);
    };
    window.addEventListener('keydown', down);
    return () => window.removeEventListener('keydown', down);
  }, [phase, players, steer]);

  const choose = (n: number) => {
    setPlayers(n);
    game.current = fresh();
    setScore(0);
    setPhase('ready');
  };

  const title = ({
    playing: '',
    ready: 'Dodge the blue blocks',
    crashed: players === 2 ? `${ROADS[loser].name} crashed, ${ROADS[1 - loser].name} won` : 'Crashed',
    finished: players === 2 ? 'Both reached the high score' : 'High score reached',
  } satisfies Record<Phase, string>)[phase];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-2xl">Play it here</h3>
          <p className="mt-2 text-[0.9375rem] text-ink/70">Rebuilt for the browser in new colours, with the original lanes, blocks and rules.</p>
        </div>
        <div className="flex gap-1 rounded-full border border-ink/20 p-1" role="group" aria-label="Players">
          {[1, 2].map((n) => (
            <button key={n} type="button" aria-pressed={players === n} onClick={() => choose(n)} className={`min-h-11 rounded-full px-4 text-sm font-medium transition-colors ${players === n ? 'bg-ink text-white' : 'text-ink/60 hover:text-ink'}`}>
              {n} player{n > 1 && 's'}
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-ink text-white">
        <canvas ref={canvas} tabIndex={-1} className={`mx-auto block max-h-[min(62dvh,32rem)] w-full outline-none ${players === 2 ? 'aspect-[126/70]' : 'aspect-[66/70] sm:aspect-[126/70]'}`} role="img" aria-label="Car game: steer between two lanes to avoid blocks" />
        <p className="absolute left-4 top-3 rounded-lg bg-ink/80 px-2.5 py-1 font-mono tabular-nums">Score {score}</p>
        {phase !== 'playing' && (
          <div className="absolute inset-0 grid place-items-center bg-ink/75 p-6 text-center">
            <div>
              <p className="text-2xl font-bold tracking-tight" role="status">{title}</p>
              <p className="mx-auto mt-2 max-w-xs text-[0.9375rem] text-white/80">
                {players === 2 ? 'Player 1 steers with A and D. Player 2 uses the left and right arrow keys.' : 'Steer with A and D, the arrow keys, or the buttons below.'}
              </p>
              <button type="button" onClick={start} className="btn btn-light mt-5">
                {phase === 'ready' ? <Play size={18} aria-hidden="true" /> : <RotateCcw size={18} aria-hidden="true" />}{phase === 'ready' ? 'Start driving' : 'Drive again'}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 flex gap-3">
        {ROADS.slice(0, players).map((r, p) => (
          <div key={r.name} className="flex flex-1 touch-manipulation gap-2">
            {[0, 1].map((side) => (
              <button key={side} type="button" onPointerDown={() => steer(p, side)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') steer(p, side); }} aria-label={`${players === 2 ? `${r.name}: ` : ''}${side ? 'right' : 'left'} lane`} className="grid min-h-13 flex-1 select-none place-items-center rounded-2xl border border-ink/20 active:bg-ink active:text-white">
                {side ? <ArrowRight aria-hidden="true" /> : <ArrowLeft aria-hidden="true" />}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
