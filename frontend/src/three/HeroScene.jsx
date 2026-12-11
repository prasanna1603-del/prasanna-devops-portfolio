import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars, Line } from "@react-three/drei";
import * as THREE from "three";

const CYAN = "#00D4FF";
const VIOLET = "#8B5CF6";
const MINT = "#00FFA3";

function CloudCore({ speed }) {
  const group = useRef();
  const lobes = useMemo(
    () => [
      { p: [0, 0.3, 0], r: 1.55 },
      { p: [-1.5, -0.35, 0.2], r: 1.0 },
      { p: [1.45, -0.45, -0.15], r: 1.05 },
      { p: [0.65, 1.05, 0.1], r: 0.95 },
      { p: [-0.7, 0.95, -0.25], r: 0.85 },
      { p: [2.15, -0.95, 0.3], r: 0.65 },
      { p: [-2.25, -0.85, -0.1], r: 0.6 },
    ],
    []
  );
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.18 * speed;
  });
  return (
    <group ref={group} position={[0, 0.35, 0]} scale={[1, 0.82, 1]}>
      {lobes.map((l, i) => (
        <group key={i} position={l.p}>
          <mesh>
            <sphereGeometry args={[l.r, 22, 22]} />
            <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.16} />
          </mesh>
          <mesh scale={0.985}>
            <sphereGeometry args={[l.r, 16, 16]} />
            <meshBasicMaterial color={VIOLET} wireframe transparent opacity={0.05} />
          </mesh>
        </group>
      ))}
      {/* core glow */}
      <mesh>
        <sphereGeometry args={[0.55, 24, 24]} />
        <meshBasicMaterial color={MINT} transparent opacity={0.14} />
      </mesh>
    </group>
  );
}

function OrbitRing({ radius, tilt, speed, children }) {
  const ref = useRef();
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * speed;
  });
  return (
    <group rotation={tilt}>
      <group ref={ref}>{children}</group>
    </group>
  );
}

function Containers({ speed }) {
  const items = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return { pos: [Math.cos(a) * 3.4, Math.sin(a) * 3.4, (i % 2) * 0.6 - 0.3], color: i % 2 ? CYAN : VIOLET };
      }),
    []
  );
  return (
    <OrbitRing tilt={[1.15, 0, 0.35]} speed={0.22 * speed}>
      {items.map((it, i) => (
        <mesh key={i} position={it.pos} rotation={[0.4, 0.6, 0]}>
          <boxGeometry args={[0.42, 0.3, 0.3]} />
          <meshBasicMaterial color={it.color} transparent opacity={0.12} />
        </mesh>
      ))}
      {items.map((it, i) => (
        <lineSegments key={`e${i}`} position={it.pos} rotation={[0.4, 0.6, 0]}>
          <edgesGeometry args={[new THREE.BoxGeometry(0.42, 0.3, 0.3)]} />
          <lineBasicMaterial color={it.color} transparent opacity={0.85} />
        </lineSegments>
      ))}
    </OrbitRing>
  );
}

function K8sWheel({ position, speed }) {
  const ref = useRef();
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * 0.5 * speed;
  });
  const spokes = useMemo(() => Array.from({ length: 7 }, (_, i) => (i / 7) * Math.PI * 2), []);
  return (
    <group ref={ref} position={position}>
      <mesh>
        <torusGeometry args={[0.62, 0.05, 12, 40]} />
        <meshBasicMaterial color={VIOLET} transparent opacity={0.8} />
      </mesh>
      {spokes.map((a, i) => (
        <mesh key={i} rotation={[0, 0, a]}>
          <cylinderGeometry args={[0.02, 0.02, 1.16, 6]} />
          <meshBasicMaterial color={CYAN} transparent opacity={0.55} />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[0.13, 12, 12]} />
        <meshBasicMaterial color={VIOLET} />
      </mesh>
    </group>
  );
}

function ServerRack({ position, speed }) {
  const dots = useRef();
  useFrame(({ clock }) => {
    if (dots.current) {
      const t = clock.getElapsedTime();
      dots.current.children.forEach((d, i) => {
        d.visible = Math.sin(t * 2.4 + i * 1.7) > 0;
      });
    }
  });
  return (
    <group position={position} rotation={[0, 0.5, 0]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, i * 0.34, 0]}>
          <boxGeometry args={[0.72, 0.28, 0.5]} />
          <meshBasicMaterial color="#0B1120" transparent opacity={0.9} />
        </mesh>
      ))}
      {[0, 1, 2].map((i) => (
        <lineSegments key={`e${i}`} position={[0, i * 0.34, 0]}>
          <edgesGeometry args={[new THREE.BoxGeometry(0.72, 0.28, 0.5)]} />
          <lineBasicMaterial color={CYAN} transparent opacity={0.7} />
        </lineSegments>
      ))}
      <group ref={dots}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0.2, i * 0.34, 0.26]}>
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshBasicMaterial color={i % 2 ? MINT : CYAN} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function DataStreams({ speed }) {
  const curves = useMemo(
    () => [
      new THREE.CatmullRomCurve3([new THREE.Vector3(-3.2, -1.7, -0.6), new THREE.Vector3(-1.4, -0.4, 0.4), new THREE.Vector3(-0.4, 0.2, 0.8)]),
      new THREE.CatmullRomCurve3([new THREE.Vector3(3.4, -1.3, -1), new THREE.Vector3(1.8, -0.2, -0.2), new THREE.Vector3(0.6, 0.4, 0.6)]),
      new THREE.CatmullRomCurve3([new THREE.Vector3(0, 2.6, -1.4), new THREE.Vector3(0.4, 1.4, 0), new THREE.Vector3(0, 0.6, 0.4)]),
    ],
    []
  );
  const packets = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;
    if (packets.current) {
      packets.current.children.forEach((p, i) => {
        const u = (t * 0.22 + i * 0.31) % 1;
        p.position.copy(curves[i % curves.length].getPoint(u));
      });
    }
  });
  return (
    <group>
      {curves.map((c, i) => (
        <group key={i}>
          <Line points={c.getPoints(30)} color={i === 2 ? MINT : CYAN} transparent opacity={0.28} lineWidth={1} />
        </group>
      ))}
      <group ref={packets}>
        {curves.map((_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshBasicMaterial color={i === 2 ? MINT : CYAN} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function OrbitIcons({ speed }) {
  const icons = useMemo(
    () => [
      { geo: <octahedronGeometry args={[0.26, 0]} />, color: CYAN, r: 4.1, tilt: [0.3, 0, 0.2], sp: 0.3, offset: 0 },
      { geo: <icosahedronGeometry args={[0.24, 0]} />, color: VIOLET, r: 4.6, tilt: [-0.4, 0, -0.3], sp: -0.24, offset: 2 },
      { geo: <torusGeometry args={[0.22, 0.07, 8, 20]} />, color: MINT, r: 3.8, tilt: [0.9, 0, 0.5], sp: 0.34, offset: 4 },
      { geo: <tetrahedronGeometry args={[0.28, 0]} />, color: CYAN, r: 4.9, tilt: [-0.2, 0, 0.9], sp: -0.2, offset: 1 },
    ],
    []
  );
  return (
    <>
      {icons.map((ic, i) => (
        <OrbitRing key={i} tilt={ic.tilt} speed={ic.sp * speed}>
          <mesh position={[Math.cos(ic.offset) * ic.r, Math.sin(ic.offset) * ic.r, 0]} rotation={[0.6, 0.4, 0]}>
            {ic.geo}
            <meshBasicMaterial color={ic.color} transparent opacity={0.75} wireframe={i % 2 === 0} />
          </mesh>
        </OrbitRing>
      ))}
    </>
  );
}

function Rig({ speed }) {
  const { camera } = useThree();
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 1.4;
      target.current.y = (e.clientY / window.innerHeight - 0.5) * 0.9;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  useFrame((_, dt) => {
    const k = Math.min(1, dt * 2.2);
    camera.position.x += (target.current.x - camera.position.x) * k;
    camera.position.y += (0.4 + target.current.y - camera.position.y) * k;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene({ speed = 1 }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.4, 9.2], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[6, 6, 6]} intensity={1.2} color={CYAN} />
      <pointLight position={[-6, -4, 3]} intensity={0.9} color={VIOLET} />
      <Stars radius={40} depth={30} count={1400} factor={3} saturation={0} fade speed={0.6 * speed} />
      <CloudCore speed={speed} />
      <Containers speed={speed} />
      <DataStreams speed={speed} />
      <OrbitIcons speed={speed} />
      <K8sWheel position={[3.3, -1.7, -0.8]} speed={speed} />
      <K8sWheel position={[-3.6, 1.9, -1.2]} speed={speed * 0.7} />
      <ServerRack position={[-3.6, -2.1, -0.4]} speed={speed} />
      <ServerRack position={[4.4, -2.4, -1.4]} speed={speed} />
      <Rig speed={speed} />
    </Canvas>
  );
}
