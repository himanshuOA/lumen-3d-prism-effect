import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

const isMobile = typeof window !== 'undefined' &&
  (window.innerWidth < 768 || /Android|iPhone|iPad/i.test(navigator.userAgent));

const SHARDS = 7;
const DETAIL = isMobile ? 3 : 4;

/* ---------------- compact 3D value noise (rock displacement) ------------------ */
function hash3(x, y, z) {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}
const smooth = (t) => t * t * (3 - 2 * t);
function noise3(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const fx = smooth(x - ix), fy = smooth(y - iy), fz = smooth(z - iz);
  const lerp = (a, b, t) => a + (b - a) * t;
  const c = (dx, dy, dz) => hash3(ix + dx, iy + dy, iz + dz);
  const x00 = lerp(c(0,0,0), c(1,0,0), fx);
  const x10 = lerp(c(0,1,0), c(1,1,0), fx);
  const x01 = lerp(c(0,0,1), c(1,0,1), fx);
  const x11 = lerp(c(0,1,1), c(1,1,1), fx);
  return lerp(lerp(x00, x10, fy), lerp(x01, x11, fy), fz) * 2 - 1;
}
function fbm(x, y, z) {
  let v = 0, a = 0.5, f = 1;
  for (let i = 0; i < 4; i++) { v += a * noise3(x * f, y * f, z * f); f *= 2.1; a *= 0.5; }
  return v;
}

/* ---------------- build rock, then Voronoi-fracture it ------------------------ */
function buildShards() {
  const base = new THREE.IcosahedronGeometry(2.05, DETAIL).toNonIndexed();
  const pos = base.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = v.clone().normalize();
    const d = fbm(n.x * 1.8, n.y * 1.8, n.z * 1.8) * 0.34
            + fbm(n.x * 5.5, n.y * 5.5, n.z * 5.5) * 0.12;
    v.addScaledVector(n, d);
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  const seeds = [];
  for (let i = 0; i < SHARDS; i++) {
    const y = 1 - (i / (SHARDS - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const th = Math.PI * (1 + Math.sqrt(5)) * i;
    seeds.push(new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r));
  }

  const groups = Array.from({ length: SHARDS }, () => []);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const cen = new THREE.Vector3();
  for (let t = 0; t < pos.count; t += 3) {
    a.fromBufferAttribute(pos, t);
    b.fromBufferAttribute(pos, t + 1);
    c.fromBufferAttribute(pos, t + 2);
    cen.copy(a).add(b).add(c).multiplyScalar(1 / 3);
    const dir = cen.clone().normalize();
    let best = 0, bestD = -Infinity;
    for (let s = 0; s < SHARDS; s++) {
      const d = dir.dot(seeds[s]);
      if (d > bestD) { bestD = d; best = s; }
    }
    groups[best].push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  }

  return groups.map((arr) => {
    const g = new THREE.BufferGeometry();
    const f = new Float32Array(arr);
    const centroid = new THREE.Vector3();
    for (let j = 0; j < f.length; j += 3) centroid.add(new THREE.Vector3(f[j], f[j+1], f[j+2]));
    centroid.multiplyScalar(3 / f.length);
    for (let j = 0; j < f.length; j += 3) {
      f[j] -= centroid.x; f[j+1] -= centroid.y; f[j+2] -= centroid.z;
    }
    g.setAttribute('position', new THREE.BufferAttribute(f, 3));
    g.computeVertexNormals();
    return { geo: g, origin: centroid, dir: centroid.clone().normalize() };
  });
}

/* ---------------- the monolith ------------------------------------------------ */
function Monolith({ scrollRef }) {
  const group = useRef();
  const refs = useRef([]);
  const shards = useMemo(() => buildShards(), []);
  const eased = useRef(0);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const target = Math.min(scrollRef.current / 3, 1);
    eased.current += (target - eased.current) * Math.min(1, dt * 3.2);
    const f = eased.current;

    if (group.current) {
      group.current.rotation.y = t * 0.075 + f * 0.9;
      group.current.rotation.x = Math.sin(t * 0.18) * 0.09;
    }

    shards.forEach((s, i) => {
      const m = refs.current[i];
      if (!m) return;
      const lag = (i / SHARDS) * 0.35;
      const fi = Math.max(0, Math.min(1, (f - lag) / (1 - lag)));
      const push = fi * (1.4 + (i % 3) * 0.35);
      m.position.copy(s.origin).addScaledVector(s.dir, push);
      m.position.y += Math.sin(t * 0.5 + i) * 0.05 * fi;
      m.rotation.x = fi * (0.5 + i * 0.2);
      m.rotation.z = fi * (-0.4 + i * 0.15);
    });
  });

  return (
    <group ref={group}>
      <LightCore scrollRef={scrollRef} />
      {shards.map((s, i) => (
        <mesh key={i} ref={el => (refs.current[i] = el)} geometry={s.geo} position={s.origin}>
          <meshPhysicalMaterial
            color="#0B0C11"
            roughness={0.14}
            metalness={0.55}
            clearcoat={1}
            clearcoatRoughness={0.12}
            reflectivity={1}
            side={THREE.DoubleSide}
            envMapIntensity={1.5}
          />
        </mesh>
      ))}
    </group>
  );
}

function LightCore({ scrollRef }) {
  const ref = useRef();
  const mat = useRef();
  const light = useRef();
  const eased = useRef(0);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const target = Math.min(scrollRef.current / 3, 1);
    eased.current += (target - eased.current) * Math.min(1, dt * 3.2);
    const f = eased.current;
    const pulse = 0.9 + Math.sin(t * 1.6) * 0.12;

    if (ref.current) ref.current.scale.setScalar((0.55 + f * 1.15) * pulse);
    if (mat.current) mat.current.emissiveIntensity = (0.5 + f * 3.4) * pulse;
    if (light.current) light.current.intensity = (0.4 + f * 9) * pulse;
  });

  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1, 3]} />
        <meshStandardMaterial
          ref={mat}
          color="#F5A623"
          emissive="#F5A623"
          emissiveIntensity={0.5}
          roughness={0.4}
          toneMapped={false}
        />
      </mesh>
      <pointLight ref={light} color="#F5A623" distance={16} decay={2} />
    </group>
  );
}

/* ---------------- ash in the air ---------------------------------------------- */
function Dust({ count = isMobile ? 400 : 900 }) {
  const ref = useRef();
  const geo = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 9;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(ph) * Math.cos(th);
      arr[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.65;
      arr[i * 3 + 2] = r * Math.cos(ph);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }, [count]);

  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.y = s.clock.elapsedTime * 0.018;
      ref.current.rotation.z = Math.sin(s.clock.elapsedTime * 0.06) * 0.1;
    }
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        size={0.028} color="#F5A623" transparent opacity={0.42}
        sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function CameraRig({ scrollRef }) {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useFrame(() => {
    const z = 8.2 + Math.min(scrollRef.current / 3, 1) * 1.6;
    camera.position.x += (mouse.current.x * 1.0 - camera.position.x) * 0.035;
    camera.position.y += (-mouse.current.y * 0.6 - camera.position.y) * 0.035;
    camera.position.z += (z - camera.position.z) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene3D({ scrollRef }) {
  const reduced = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <Canvas
        camera={{ position: [0, 0, 8.2], fov: 42 }}
        dpr={[1, 1.25]}
        gl={{ antialias: false, powerPreference: 'high-performance', stencil: false }}
      >
        <color attach="background" args={['#0F1117']} />
        <fog attach="fog" args={['#0F1117', 9, 20]} />

        <ambientLight intensity={0.18} />
        <directionalLight position={[-5, 6, 4]} intensity={0.55} color="#C9D3E8" />
        <pointLight position={[5, -2, -6]} intensity={3.2} color="#F5A623" distance={22} />
        <pointLight position={[-6, -3, 3]} intensity={0.7} color="#2ECC8A" distance={18} />

        <Environment resolution={128} frames={1}>
          <Lightformer intensity={2.6} position={[0, 4, -6]} scale={[10, 4, 1]} color="#F5A623" />
          <Lightformer intensity={1.1} position={[-6, 1, 2]} scale={[6, 6, 1]} color="#8FA3C8" />
          <Lightformer intensity={0.8} position={[6, -2, 3]} scale={[6, 6, 1]} color="#2ECC8A" />
        </Environment>

        <Monolith scrollRef={scrollRef} />
        <Dust />
        {!reduced && <CameraRig scrollRef={scrollRef} />}

        {!isMobile && (
          <EffectComposer disableNormalPass multisampling={0}>
            <Bloom intensity={0.85} luminanceThreshold={0.28} luminanceSmoothing={0.85} mipmapBlur />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
