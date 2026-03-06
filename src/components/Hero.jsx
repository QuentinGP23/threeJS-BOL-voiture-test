import { useEffect, useRef, Suspense, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import cars from "../data/cars";

function HeroModel({ path }) {
  const { scene } = useGLTF(path);
  const ref = useRef();

  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    if (!ref.current) return;
    const box = new THREE.Box3().setFromObject(ref.current);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    ref.current.scale.setScalar(5 / maxDim);
    const boxScaled = new THREE.Box3().setFromObject(ref.current);
    const center = new THREE.Vector3();
    boxScaled.getCenter(center);
    ref.current.position.sub(center);
    const boxFinal = new THREE.Box3().setFromObject(ref.current);
    ref.current.position.y -= boxFinal.min.y;
  }, [clonedScene]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.15;
  });

  return <primitive ref={ref} object={clonedScene} />;
}

export default function Hero() {
  // Use the Mazda — lightest model (76K verts vs 480K)
  const heroCar = cars[1];

  return (
    <section className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [4, 1.5, 4], fov: 35 }}
          dpr={1}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ background: "transparent" }}
        >
          <ambientLight intensity={1} />
          <directionalLight position={[10, 10, 5]} intensity={2} />
          <Suspense fallback={null}>
            <HeroModel path={heroCar.modelPath} />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 h-full flex flex-col justify-end pb-24 px-8 max-w-7xl mx-auto pointer-events-none">
        <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">
          Collection exclusive
        </p>
        <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tight mb-6">
          L'art de
          <br />
          l'automobile
        </h1>
        <p className="text-lg text-gray-500 max-w-md font-light">
          Découvrez notre sélection de véhicules d'exception en 3D interactive.
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400">Scroll</span>
          <div className="w-px h-10 bg-gray-300 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
