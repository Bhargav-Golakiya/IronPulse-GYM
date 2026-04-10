import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, MeshDistortMaterial } from "@react-three/drei";
import { useRef, Suspense } from "react";
import * as THREE from "three";

const EnergyOrb = ({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.3 * speed;
      ref.current.rotation.y = state.clock.elapsedTime * 0.5 * speed;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={ref} position={position}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial color={color} distort={0.4} speed={2} roughness={0.2} metalness={0.8} />
      </mesh>
    </Float>
  );
};

const Dumbbell = ({ position }: { position: [number, number, number] }) => {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8) * 0.3;
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  return (
    <group ref={ref} position={position}>
      {/* Bar */}
      <mesh>
        <cylinderGeometry args={[0.05, 0.05, 2.5, 16]} />
        <meshStandardMaterial color="#444" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Weights */}
      {[-1.1, -0.9, 0.9, 1.1].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.12, 32]} />
          <meshStandardMaterial color={i < 2 ? "#0080ff" : "#e03030"} metalness={0.7} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
};

const HeroScene = () => (
  <div className="absolute inset-0">
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#0080ff" />
        <pointLight position={[-5, -3, 3]} intensity={0.6} color="#e03030" />
        <spotLight position={[0, 8, 4]} angle={0.3} penumbra={1} intensity={0.8} />

        <EnergyOrb position={[-2.5, 1, -1]} color="#0080ff" speed={0.8} />
        <EnergyOrb position={[2.8, -0.5, -2]} color="#e03030" speed={1.2} />
        <EnergyOrb position={[0, 2, -3]} color="#0060cc" speed={0.6} />
        <Dumbbell position={[2, 0.5, 0]} />

        <Environment preset="night" />
      </Suspense>
    </Canvas>
  </div>
);

export default HeroScene;
