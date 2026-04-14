import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Float, MeshDistortMaterial } from "@react-three/drei";
import { Suspense } from "react";

function DoctorModel() {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <MeshDistortMaterial
          color="#3b82f6"
          speed={2}
          distort={0.3}
          radius={1}
        />
      </mesh>
      {/* Simplified "Doctor" representation with a stethoscope-like ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
        <torusGeometry args={[1.2, 0.05, 16, 100]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
    </Float>
  );
}

export const VirtualDoctor = () => {
  return (
    <div className="w-full h-64 bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <DoctorModel />
          <OrbitControls enableZoom={false} />
        </Suspense>
      </Canvas>
    </div>
  );
};
