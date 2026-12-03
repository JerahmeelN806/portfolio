import { Float, Line, RoundedBox } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { MathUtils, Vector3 } from 'three';
import type { Group, PointLight } from 'three';
import type { SceneProps } from './Sculpture';

const logoSegments = [
  [-0.53, 0.21, -0.36, -0.09],
  [-0.24, 0.21, 0.01, -0.24],
  [0.01, -0.24, 0.29, 0.21],
  [0.32, -0.11, 0.51, 0.21],
];

function LogoGeometry() {
  return (
    <group>
      {logoSegments.map(([x1, y1, x2, y2], index) => (
        <mesh key={index} position={[(x1 + x2) / 2, (y1 + y2) / 2, 0]}
          rotation={[0, 0, Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2]}>
          <capsuleGeometry args={[0.065, Math.hypot(x2 - x1, y2 - y1), 4, 10]} />
          <meshStandardMaterial color={index % 2 ? '#078cff' : '#22dfff'} emissive="#006dea" emissiveIntensity={0.36} metalness={0.26} roughness={0.24} />
        </mesh>
      ))}
    </group>
  );
}

const signaturePoints = [
  [-1.72, 0.95], [-0.92, -0.88], [-0.07, 0.57], [0.78, -0.88], [1.68, 0.95],
] as const;

function SignatureMark() {
  return <group rotation={[0.12, -0.18, -0.08]}>
    <group position={[0.07, -0.05, -0.24]}>
      {signaturePoints.slice(0, -1).map(([x1, y1], index) => {
        const [x2, y2] = signaturePoints[index + 1];
        const length = Math.hypot(x2 - x1, y2 - y1);
        const angle = Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2;
        return <group key={index} position={[(x1 + x2) / 2, (y1 + y2) / 2, 0]} rotation={[0, 0, angle]}>
          <RoundedBox args={[0.29, length + 0.12, 0.36]} radius={0.055} smoothness={3}>
            <meshStandardMaterial color={index % 2 ? '#f0c5aa' : '#922412'} metalness={0.56} roughness={0.42} />
          </RoundedBox>
          <mesh position={[0, 0, 0.185]}>
            <planeGeometry args={[0.067, length - 0.11]} />
            <meshBasicMaterial color={index % 2 ? '#fff1de' : '#ff7a4e'} />
          </mesh>
        </group>;
      })}
    </group>
    <Line points={signaturePoints.map(([x, y]) => [x + 0.3, y - 0.36, -0.55])}
      color="#ffb38f" lineWidth={1} transparent opacity={0.65} />
    <Line points={[[-1.87, -1.18, -0.6], [1.84, -1.18, -0.6]]} color="#ffb38f" lineWidth={1} transparent opacity={0.55} />
    <Line points={[[-1.87, -1.27, -0.6], [-1.87, -1.09, -0.6]]} color="#ffb38f" lineWidth={1} transparent opacity={0.55} />
    <Line points={[[1.84, -1.27, -0.6], [1.84, -1.09, -0.6]]} color="#ffb38f" lineWidth={1} transparent opacity={0.55} />
  </group>;
}

function Panel({ width, height, hue, opacity }: { width: number; height: number; hue: string; opacity: number }) {
  const points = useMemo(() => {
    const radius = 0.1;
    return Array.from({ length: 37 }, (_, index) => {
      const step = index % 36;
      const quadrant = Math.floor(step / 9);
      const angle = (quadrant + (step % 9) / 8) * Math.PI / 2;
      const x = quadrant === 0 || quadrant === 3 ? 1 : -1;
      const y = quadrant <= 1 ? 1 : -1;
      return new Vector3(x * (width / 2 - radius) + Math.cos(angle) * radius, y * (height / 2 - radius) + Math.sin(angle) * radius, 0.055);
    });
  }, [width, height]);
  return (
    <>
      <RoundedBox args={[width, height, 0.11]} radius={0.055} smoothness={2}>
        <meshPhysicalMaterial color={hue} metalness={0.5}
          opacity={opacity} transparent roughness={0.42} clearcoat={0.3} depthWrite={false} />
      </RoundedBox>
      <Line points={points} color={hue} transparent opacity={0.75} lineWidth={1.1} />
    </>
  );
}

function Layer({ index, progress }: { index: number; progress: React.RefObject<number> }) {
  const group = useRef<Group>(null);
  const size = index === 3 ? 2.38 : 2.65;
  const offset = index - 1.5;
  useFrame(({ clock }, delta) => {
    if (!group.current) return;
    const time = clock.elapsedTime;
    const enter = Math.min(1, time * 1.8);
    group.current.position.y = MathUtils.damp(group.current.position.y,
      offset * (0.54 + progress.current * 0.36 + (1 - enter) * 0.25) + Math.sin(time * 0.9 + index) * 0.065, 5, delta);
    group.current.position.x = MathUtils.damp(group.current.position.x, offset * progress.current * 0.2, 4, delta);
    group.current.rotation.y = Math.sin(time * 0.44 + index) * 0.085 + offset * progress.current * 0.12;
  });
  return (
    <group ref={group} position={[0, offset * 0.8, 0]}>
      <group rotation={[-Math.PI / 2, 0, 0]}>
        <Panel width={size} height={size} hue={index % 2 ? '#5b84ff' : '#21c8ff'} opacity={index === 3 ? 0.7 : 0.48} />
        {index === 3 && <group position={[0, 0, 0.17]} rotation={[0, 0, 0.15]} scale={1.2}><LogoGeometry /></group>}
      </group>
    </group>
  );
}

function Envelope() {
  return (
    <group rotation={[0.03, -0.1, -0.12]}>
      <Panel width={2.68} height={1.65} hue="#19aafa" opacity={0.78} />
      <Line points={[[-1.27, 0.73, 0.11], [0, -0.19, 0.15], [1.27, 0.73, 0.11]]} color="#68d8ff" lineWidth={1.5} />
      <Line points={[[-1.26, -0.74, 0.086], [-0.44, -0.025, 0.1]]} color="#328aff" transparent opacity={0.68} lineWidth={1} />
      <Line points={[[1.26, -0.74, 0.086], [0.44, -0.025, 0.1]]} color="#328aff" transparent opacity={0.68} lineWidth={1} />
      <group position={[0, -0.19, 0.28]} scale={0.79}><LogoGeometry /></group>
    </group>
  );
}

function Geometry({ kind, pointer, element }: Omit<SceneProps, 'onReady' | 'active'>) {
  const model = useRef<Group>(null);
  const keyLight = useRef<PointLight>(null);
  const scroll = useRef(0);
  useEffect(() => {
    const update = () => {
      const rect = element.current?.getBoundingClientRect();
      scroll.current = rect ? MathUtils.clamp(-rect.top / Math.max(rect.height, 1), 0, 1) : 0;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [element]);
  useFrame(({ clock, camera }, delta) => {
    const group = model.current;
    if (!group) return;
    const { x, y } = pointer.current;
    const idle = Math.sin(clock.elapsedTime * 0.45);
    group.rotation.x = MathUtils.damp(group.rotation.x, -y * 0.17 + 0.08, 4, delta);
    group.rotation.y = MathUtils.damp(group.rotation.y, (kind === 'glass' ? -0.56 : -0.21) + x * 0.32 + idle * 0.11 + scroll.current * 0.25, 4, delta);
    camera.position.x = MathUtils.damp(camera.position.x, x * 0.25, 4, delta);
    camera.lookAt(0, 0, 0);
    if (keyLight.current) keyLight.current.position.set(2.5 + x * 1.2, 3 - y, 3);
  });
  return (
    <>
      <ambientLight intensity={1.3} />
      <pointLight ref={keyLight} position={[2.5, 3, 3]} intensity={kind === 'hero' ? 13 : 18} color={kind === 'hero' ? '#fff1da' : '#b7d6ff'} />
      <pointLight position={[-3, -1.4, -2]} intensity={kind === 'hero' ? 8 : 12} color={kind === 'hero' ? '#a72d13' : '#2465d8'} />
      <Float speed={0.8} rotationIntensity={0.065} floatIntensity={0.2} floatingRange={[-0.035, 0.035]}>
        <group ref={model}>
          {kind === 'glass' && [0, 1, 2, 3].map((index) => <Layer key={index} index={index} progress={scroll} />)}
          {kind === 'envelope' && <Envelope />}
          {kind === 'hero' && <SignatureMark />}
        </group>
      </Float>
    </>
  );
}

function ReportCanvas({ onReady }: Pick<SceneProps, 'onReady'>) {
  const canvas = useThree((state) => state.gl.domElement);
  useEffect(() => {
    onReady(true);
    const lost = () => onReady(false);
    const restored = () => onReady(true);
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);
    return () => {
      onReady(false);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
    };
  }, [canvas, onReady]);
  return null;
}

export default function SculptureScene({ kind, active, quality, onReady, pointer, element }: SceneProps) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, quality > 1 ? 1.5 : 1]}
      camera={{ position: [0, kind === 'glass' ? 2.25 : 0.65, kind === 'glass' ? 5.5 : 5], fov: kind === 'glass' ? 40 : 44 }}
      gl={{ alpha: true, antialias: quality > 1, powerPreference: 'low-power' }}>
      <ReportCanvas onReady={onReady} />
      <Geometry kind={kind} quality={quality} pointer={pointer} element={element} />
    </Canvas>
  );
}
