'use client';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox, Float } from '@react-three/drei';
import { supportsWebGL } from '@/lib/webgl';

// Three companies as three objects of coloured glass/metal: a block (Flux Creative — building),
// an open ring (Flux Campus — learning), a sphere (Lumo — community). Hover lifts and lights one;
// click jumps to that company's chapter. Mirrors the HTML buttons beneath for keyboard users.

function Item({ company, x, hovered, setHovered, onSelect, pointer }) {
  const ref = useRef();
  const mat = useRef();
  const on = hovered === company.id;
  useFrame((_, dt) => {
    const g = ref.current;
    const s = THREE.MathUtils.damp(g.scale.x, on ? 1.18 : hovered ? 0.88 : 1, 6, dt);
    g.scale.setScalar(s);
    g.rotation.y += dt * (on ? 0.9 : 0.25);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.current.y * 0.4, 3, dt);
    mat.current.emissiveIntensity = THREE.MathUtils.damp(mat.current.emissiveIntensity, on ? 0.55 : 0.12, 6, dt);
  });
  const material = (
    <meshStandardMaterial ref={mat} color={company.theme.accent} emissive={company.theme.accent} emissiveIntensity={0.12} metalness={0.85} roughness={0.22} />
  );
  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
      <group
        ref={ref}
        position={[x, 0, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(company.id);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(null);
          document.body.style.cursor = '';
        }}
        onClick={() => onSelect(company.id)}
      >
        {company.id === 'flux-creative' ? (
          <RoundedBox args={[1.15, 1.15, 1.15]} radius={0.12} smoothness={4}>
            {material}
          </RoundedBox>
        ) : (
          <mesh>
            {company.id === 'flux-campus' ? <torusGeometry args={[0.62, 0.22, 32, 96]} /> : <sphereGeometry args={[0.72, 64, 64]} />}
            {material}
          </mesh>
        )}
      </group>
    </Float>
  );
}

function Rig({ pointer }) {
  useFrame(({ camera }, dt) => {
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.current.x * 0.5, 2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.current.y * 0.3, 2, dt);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function FounderScene({ companies, hovered, setHovered, onSelect }) {
  const wrap = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [ok, setOk] = useState(null);
  const [visible, setVisible] = useState(true);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    setOk(supportsWebGL());
    setNarrow(window.innerWidth < 640);
    const move = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', move, { passive: true });
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting));
    if (wrap.current) io.observe(wrap.current);
    return () => {
      window.removeEventListener('pointermove', move);
      io.disconnect();
      document.body.style.cursor = '';
    };
  }, []);

  if (ok === false)
    return (
      <div className="absolute inset-0 flex items-center justify-center gap-[8vw]" aria-hidden>
        {companies.map((c, i) => (
          <span
            key={c.id}
            onPointerEnter={() => setHovered(c.id)}
            onPointerLeave={() => setHovered(null)}
            onClick={() => onSelect(c.id)}
            className="block size-[min(18vw,140px)] cursor-pointer transition-transform duration-700"
            style={{
              borderRadius: i === 0 ? '18%' : '50%',
              background: i === 1 ? 'transparent' : `radial-gradient(circle at 30% 25%, #fff6, ${c.theme.accent} 45%, ${c.theme.base})`,
              border: i === 1 ? `min(4vw,30px) solid ${c.theme.accent}` : 'none',
              boxShadow: `0 30px 80px -20px ${c.theme.glow}`,
              transform: `scale(${hovered === c.id ? 1.15 : hovered ? 0.9 : 1})`,
            }}
          />
        ))}
      </div>
    );
  const gap = narrow ? 1.75 : 2.6;

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      {ok && (
        <Canvas frameloop={visible ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 0, narrow ? 7.5 : 6.5], fov: 35 }} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={0.3} />
          <directionalLight position={[2, 3, 4]} intensity={1.2} />
          <Environment resolution={128} frames={1}>
            <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[0, 3, 4]} scale={[8, 2, 1]} />
            <Lightformer form="rect" intensity={2} color="#7b5cff" position={[-5, 0, -2]} scale={[2, 6, 1]} />
            <Lightformer form="rect" intensity={2} color="#1f9d63" position={[5, 0, -2]} scale={[2, 6, 1]} />
          </Environment>
          {companies.map((c, i) => (
            <Item key={c.id} company={c} x={(i - 1) * gap} hovered={hovered} setHovered={setHovered} onSelect={onSelect} pointer={pointer} />
          ))}
          <Rig pointer={pointer} />
        </Canvas>
      )}
    </div>
  );
}
