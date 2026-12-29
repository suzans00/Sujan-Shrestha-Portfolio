import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export interface RibbonState { target: number; position: number; speed: number }

/** Panels lie flat in the middle and bend away along an S towards both edges of the screen. */
const vertex = /* glsl */ `
  uniform float uX; uniform vec2 uSize; uniform float uHalf; uniform float uFlat;
  varying vec2 vUv; varying float vEdge;
  void main() {
    vUv = uv;
    float x = position.x * uSize.x + uX;
    float e = max(0.0, (abs(x) - uFlat) / max(0.01, uHalf - uFlat));
    float bend = e * e * (3.0 - min(e, 1.4)) * 0.5;
    float y = position.y * uSize.y * (1.0 + bend * 0.42) + sign(x) * bend * uSize.y * 0.34;
    vEdge = min(e, 1.3);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(x - sign(x) * bend * uSize.x * 0.07, y, 0.0, 1.0);
  }
`;
const fragment = /* glsl */ `
  uniform sampler2D uMap; uniform float uImage; uniform vec2 uSize; uniform float uSpeed;
  varying vec2 vUv; varying float vEdge;
  void main() {
    float box = uSize.x / uSize.y;
    vec2 uv = vUv;
    if (uImage > box) uv.x = (uv.x - 0.5) * box / uImage + 0.5;
    else uv.y = 1.0 - (1.0 - uv.y) * uImage / box;
    // Colours slip apart while the ribbon moves.
    float s = clamp(uSpeed, -1.0, 1.0) * 0.02;
    vec3 c = vec3(texture2D(uMap, uv + vec2(s, 0.0)).r, texture2D(uMap, uv).g, texture2D(uMap, uv - vec2(s, 0.0)).b);
    gl_FragColor = vec4(c * (1.0 - vEdge * 0.22), 1.0);
    #include <colorspace_fragment>
  }
`;

function Panels({ images, state, still }: { images: string[]; state: RefObject<RibbonState>; still: boolean }) {
  const textures = useLoader(THREE.TextureLoader, images);
  const viewport = useThree((s) => s.viewport);
  const group = useRef<THREE.Group>(null);
  const invalidate = useThree((s) => s.invalidate);

  const { geometry, materials } = useMemo(() => {
    textures.forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; });
    return {
      geometry: new THREE.PlaneGeometry(1, 1, 48, 1),
      materials: textures.map((t) => {
        const image = t.image as HTMLImageElement;
        return new THREE.ShaderMaterial({
          vertexShader: vertex, fragmentShader: fragment, side: THREE.DoubleSide,
          uniforms: { uMap: { value: t }, uImage: { value: image.width / image.height }, uX: { value: 0 }, uSize: { value: new THREE.Vector2(1, 1) }, uHalf: { value: 1 }, uFlat: { value: 1 }, uSpeed: { value: 0 } },
        });
      }),
    };
  }, [textures]);
  useEffect(() => () => { geometry.dispose(); materials.forEach((m) => m.dispose()); }, [geometry, materials]);
  useEffect(() => { invalidate(); }, [invalidate, viewport.width]);

  useFrame((_, delta) => {
    const s = state.current;
    const d = Math.min(delta, 0.05);
    const before = s.position;
    s.position = still ? s.target : THREE.MathUtils.damp(s.position, s.target, 6, d);
    s.speed = THREE.MathUtils.damp(s.speed, (s.position - before) / Math.max(d, 0.001) / 3, 8, d);
    const narrow = viewport.width < viewport.height * 1.5;
    const w = Math.min(viewport.width * (narrow ? 0.74 : 0.43), viewport.height * 0.92);
    const step = w + viewport.width * 0.012;
    const n = materials.length;
    materials.forEach((m, i) => {
      let k = i - s.position;
      k -= Math.round(k / n) * n;
      const u = m.uniforms;
      u.uX.value = k * step;
      u.uSize.value.set(w, w / 1.72);
      u.uHalf.value = viewport.width / 2;
      u.uFlat.value = w * 0.46;
      u.uSpeed.value = still ? 0 : s.speed;
      group.current!.children[i].visible = Math.abs(k * step) < viewport.width;
    });
  });

  return <group ref={group}>{materials.map((m, i) => <mesh key={images[i]} geometry={geometry} material={m} frustumCulled={false} />)}</group>;
}

export default function Ribbon({ images, state, still, paused }: { images: string[]; state: RefObject<RibbonState>; still: boolean; paused: boolean }) {
  return (
    <Canvas flat dpr={[1, 1.75]} camera={{ position: [0, 0, 6], fov: 40 }} gl={{ antialias: true, alpha: true }} frameloop={paused ? 'never' : 'always'} style={{ pointerEvents: 'none' }}>
      <Panels images={images} state={state} still={still} />
    </Canvas>
  );
}
