import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const ROWS = 54;
const COLS = 220;
const WIDTH = 26;
const DEPTH = 15;

/** Himalayan ridgelines as thin contour lines, drifting slowly towards the viewer. */
const height = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float ridge(vec2 p) {
    float s = 0.0, a = 0.62;
    for (int i = 0; i < 5; i++) { float n = 1.0 - abs(noise(p) * 2.0 - 1.0); s += n * n * a; p = p * 2.03 + 7.1; a *= 0.46; }
    return s;
  }
  vec3 land(vec3 p) {
    vec2 q = vec2(p.x * 0.24, (p.z - uTime * 0.22) * 0.24);
    float far = smoothstep(2.0, -9.0, p.z);
    float sides = 0.35 + 0.65 * smoothstep(0.5, 7.0, abs(p.x));
    p.y += ridge(q) * (0.5 + far * 3.1) * mix(sides, 1.0, far * 0.6);
    vec2 d = p.xz - vec2(uPointer.x * 9.0, -3.0);
    p.y += 0.55 * exp(-dot(d, d) * 0.12) * uPointer.y;
    return p;
  }
`;

function Land({ still }: { still: boolean }) {
  const { invalidate } = useThree();
  const { lines, ground, uniforms, lineMaterial, groundMaterial } = useMemo(() => {
    const position = new Float32Array(ROWS * COLS * 3);
    const line: number[] = [];
    const face: number[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        position.set([(c / (COLS - 1) - 0.5) * WIDTH, 0, 3 - (r / (ROWS - 1)) * DEPTH], i * 3);
        if (c) line.push(i - 1, i);
        if (c && r) face.push(i, i - 1, i - COLS, i - 1, i - COLS - 1, i - COLS);
      }
    }
    const attribute = new THREE.BufferAttribute(position, 3);
    const make = (index: number[]) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', attribute);
      g.setIndex(index);
      return g;
    };
    const u = { uTime: { value: 0 }, uPointer: { value: new THREE.Vector2() } };
    const vertex = (extra: string) => `${height} varying float vZ; varying float vX; void main() { vec3 p = land(position); vZ = p.z; vX = p.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); ${extra} }`;
    return {
      lines: make(line),
      ground: make(face),
      uniforms: u,
      lineMaterial: new THREE.ShaderMaterial({
        uniforms: u, transparent: true, vertexShader: vertex('gl_Position.z -= 0.0006 * gl_Position.w;'),
        fragmentShader: 'varying float vZ; varying float vX; void main() { float near = smoothstep(0.2, -4.2, vZ); float far = smoothstep(-12.0, -7.0, vZ); gl_FragColor = vec4(vec3(0.043, 0.047, 0.075), 0.4 * near * (0.35 + 0.65 * far) * smoothstep(13.0, 9.0, abs(vX))); }',
      }),
      // Paper-coloured ground hides the lines behind each ridge.
      groundMaterial: new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, colorWrite: false, vertexShader: vertex(''), fragmentShader: 'void main() { gl_FragColor = vec4(0.0); }' }),
    };
  }, []);

  useEffect(() => { invalidate(); }, [invalidate]);

  const target = useRef(new THREE.Vector2());
  useEffect(() => {
    if (still) return undefined;
    const move = (e: PointerEvent) => target.current.set((e.clientX / window.innerWidth) * 2 - 1, 1);
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [still]);

  useFrame(({ camera }, delta) => {
    if (still) return;
    const d = Math.min(delta, 0.05);
    uniforms.uTime.value += d;
    uniforms.uPointer.value.lerp(target.current, 1 - Math.exp(-d * 2.5));
    camera.position.x = uniforms.uPointer.value.x * 0.5;
    camera.lookAt(0, 1.7, -5);
  });

  return (
    <>
      <mesh geometry={ground} material={groundMaterial} frustumCulled={false} renderOrder={0} />
      <lineSegments geometry={lines} material={lineMaterial} frustumCulled={false} renderOrder={1} />
    </>
  );
}

export default function Terrain({ still, paused, onReady }: { still: boolean; paused: boolean; onReady: () => void }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 2.5, 7.2], fov: 42 }} gl={{ antialias: true, alpha: true }} frameloop={paused ? 'never' : still ? 'demand' : 'always'} style={{ pointerEvents: 'none' }}
      onCreated={({ camera }) => { camera.lookAt(0, 1.7, -5); onReady(); }}>
      <Land still={still} />
    </Canvas>
  );
}
