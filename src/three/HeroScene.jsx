import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Volume côtelé, reprise de l'objet 3D lilas de la présentation :
 * un tube ondulé fait de fines côtes verticales, ouvert aux extrémités.
 */
function makeRibbedGeometry({ segU, segV, ribs, height = 1.75, radius = 1, twist = 1.4 }) {
  const geo = new THREE.BufferGeometry();
  const pos = [];
  const uv = [];
  const idx = [];
  for (let j = 0; j <= segV; j++) {
    const v = j / segV; // 0..1
    const y = (v - 0.5) * height;
    // Silhouette bombée et légèrement pincée, comme l'objet du PDF
    const bulge = 0.78 + 0.32 * Math.sin(v * Math.PI) - 0.08 * Math.sin(v * Math.PI * 3);
    const cx = 0.12 * Math.sin(v * Math.PI * 2.2);
    const cz = 0.1 * Math.cos(v * Math.PI * 1.7);
    for (let i = 0; i <= segU; i++) {
      const u = (i / segU) * Math.PI * 2;
      const rib = Math.pow(Math.abs(Math.sin((u * ribs) / 2 + v * twist * 6)), 0.7);
      const r = radius * bulge * (1 + 0.045 * rib);
      pos.push(cx + Math.cos(u) * r, y, cz + Math.sin(u) * r);
      uv.push(i / segU, v);
    }
  }
  const row = segU + 1;
  for (let j = 0; j < segV; j++) {
    for (let i = 0; i < segU; i++) {
      const a = j * row + i;
      const b = a + row;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  geo.setIndex(idx);
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  return geo;
}

function Ribbed({ geometry, outer = '#e6cdfb', inner = '#9b4fd6', ...props }) {
  return (
    <group {...props}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color={outer}
          roughness={0.38}
          metalness={0}
          clearcoat={0.6}
          clearcoatRoughness={0.35}
          sheen={1}
          sheenColor="#f6e9ff"
          sheenRoughness={0.4}
          side={THREE.FrontSide}
        />
      </mesh>
      <mesh geometry={geometry}>
        <meshStandardMaterial color={inner} roughness={0.5} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function Rig({ pointer, scrollRef, reduced, lite }) {
  const main = useRef();
  const satA = useRef();
  const satB = useRef();
  const group = useRef();
  const { viewport } = useThree();

  const geoMain = useMemo(
    () => makeRibbedGeometry(lite ? { segU: 240, segV: 70, ribs: 64 } : { segU: 420, segV: 130, ribs: 80 }),
    [lite]
  );
  const geoSmall = useMemo(
    () => makeRibbedGeometry({ segU: lite ? 140 : 220, segV: lite ? 30 : 50, ribs: 40, height: 1.4, twist: 0.6 }),
    [lite]
  );
  useEffect(() => () => {
    geoMain.dispose();
    geoSmall.dispose();
  }, [geoMain, geoSmall]);

  const narrow = viewport.aspect < 0.9;

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const p = reduced ? 0 : scrollRef.current; // 0 en haut du hero, 1 quand il est sorti de l'écran
    const k = Math.min(1, dt * 3.5);
    const g = group.current;
    if (!g) return;

    // Moment piloté par le scroll : l'objet bascule, s'éloigne et se décale
    const targetRX = pointer.current.y * 0.35 + p * 1.1;
    const targetRY = pointer.current.x * 0.6 + p * 1.6;
    g.rotation.x += (targetRX - g.rotation.x) * k;
    g.rotation.y += (targetRY - g.rotation.y) * k;
    const baseX = narrow ? 0 : viewport.width * 0.26;
    g.position.x += (baseX + (narrow ? 0 : p * viewport.width * 0.08) - g.position.x) * k;
    g.position.y += ((narrow ? viewport.height * 0.2 : 0) + p * 1.6 - g.position.y) * k;
    const s = (narrow ? 0.6 : 0.74) * (1 - p * 0.35);
    g.scale.setScalar(g.scale.x + (s - g.scale.x) * k);

    if (!reduced) {
      main.current.rotation.y = t * 0.18;
      main.current.rotation.z = Math.sin(t * 0.4) * 0.08;
      satA.current.rotation.set(t * 0.3, t * 0.4, 0.6);
      satA.current.position.y = 1.55 + Math.sin(t * 0.8) * 0.12;
      satB.current.rotation.set(-t * 0.25, t * 0.2, -0.4);
      satB.current.position.y = -1.6 + Math.cos(t * 0.7) * 0.1;
    }
  });

  return (
    <group ref={group}>
      <group ref={main} rotation={[0.62, 0, 0.22]}>
        <Ribbed geometry={geoMain} />
      </group>
      <group ref={satA} position={[-1.45, 1.55, -0.4]} scale={0.32}>
        <Ribbed geometry={geoSmall} />
      </group>
      <group ref={satB} position={[1.35, -1.6, 0.2]} scale={0.26}>
        <Ribbed geometry={geoSmall} />
      </group>
    </group>
  );
}

export default function HeroScene({ reduced, onReady }) {
  const pointer = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const wrap = useRef();
  const [visible, setVisible] = useState(true);
  const lite = useMemo(() => window.matchMedia('(max-width: 760px), (pointer: coarse)').matches, []);

  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onTouch = (e) => {
      const t = e.touches[0];
      if (t) onMove(t);
    };
    // Gyroscope (Android et navigateurs qui l'exposent sans permission)
    const onTilt = (e) => {
      if (e.gamma == null) return;
      pointer.current.x = Math.max(-1, Math.min(1, e.gamma / 30));
      pointer.current.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    };
    const onScroll = () => {
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
    };
    onScroll();
    if (!reduced) {
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('touchmove', onTouch, { passive: true });
      window.addEventListener('deviceorientation', onTilt, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
    } else {
      pointer.current = { x: 0, y: 0 };
    }
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting), { threshold: 0 });
    if (wrap.current) io.observe(wrap.current);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('deviceorientation', onTilt);
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, [reduced]);

  return (
    <div ref={wrap} className="hero-scene" aria-hidden="true">
      <Canvas
        dpr={[1, lite ? 1.5 : 2]}
        camera={{ position: [0, 0, 5.2], fov: 38 }}
        gl={{ antialias: !lite, alpha: true, powerPreference: 'high-performance' }}
        frameloop={reduced ? 'demand' : visible ? 'always' : 'never'}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          onReady?.();
        }}
      >
        <Environment />
        <ambientLight intensity={0.25} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} color="#ffffff" />
        <directionalLight position={[-4, -2, -3]} intensity={2.4} color="#cb79f7" />
        <pointLight position={[0, 0, 2.5]} intensity={6} distance={6} color="#bd67eb" />
        <Rig pointer={pointer} scrollRef={scrollRef} reduced={reduced} lite={lite} />
      </Canvas>
    </div>
  );
}
