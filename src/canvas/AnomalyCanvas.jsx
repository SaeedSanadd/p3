import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, Preload, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const DistortedSphere = () => {
  const meshRef = useRef(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.1;
      meshRef.current.rotation.y = time * 0.15;
      
      // React to mouse
      const mouseX = (state.mouse.x * Math.PI) / 4;
      const mouseY = (state.mouse.y * Math.PI) / 4;
      
      meshRef.current.rotation.x += (mouseY - meshRef.current.rotation.x) * 0.05;
      meshRef.current.rotation.y += (mouseX - meshRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} scale={1.5}>
      <icosahedronGeometry args={[2, 20]} />
      <MeshDistortMaterial
        color="#3b0764"
        envMapIntensity={1}
        clearcoat={1}
        clearcoatRoughness={0.1}
        metalness={0.8}
        roughness={0.2}
        distort={0.4}
        speed={2}
        wireframe={true}
      />
    </mesh>
  );
};

const AnomalyCanvas = () => {
  return (
    <div className="w-full h-screen absolute inset-0 z-[-1] bg-[#030014]">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#c084fc" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#ec4899" />
        <Suspense fallback={null}>
          <DistortedSphere />
        </Suspense>
        <Preload all />
      </Canvas>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#030014]/50 to-[#030014] pointer-events-none" />
    </div>
  );
};

export default AnomalyCanvas;
