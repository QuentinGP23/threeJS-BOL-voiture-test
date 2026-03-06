import { useState, useRef, useEffect, Suspense, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import cars from "../data/cars";

function SyncedModel({ path, targetScale = 3, rotationRef }) {
  const { scene } = useGLTF(path);
  const ref = useRef();

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (child.isMesh && child.material) child.material = child.material.clone();
    });
    return clone;
  }, [scene]);

  useEffect(() => {
    if (!ref.current) return;
    const box = new THREE.Box3().setFromObject(ref.current);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    ref.current.scale.setScalar(targetScale / maxDim);
    const boxScaled = new THREE.Box3().setFromObject(ref.current);
    const center = new THREE.Vector3();
    boxScaled.getCenter(center);
    ref.current.position.sub(center);
    const boxFinal = new THREE.Box3().setFromObject(ref.current);
    ref.current.position.y -= boxFinal.min.y;
  }, [clonedScene, targetScale]);

  useFrame(() => {
    if (ref.current && rotationRef.current !== undefined) {
      ref.current.rotation.y = rotationRef.current;
    }
  });

  return <primitive ref={ref} object={clonedScene} />;
}

function LightCanvas({ modelPath, rotationRef }) {
  return (
    <Canvas
      camera={{ position: [3, 1.5, 3], fov: 35 }}
      dpr={[0.5, 1]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={1} />
      <directionalLight position={[8, 8, 5]} intensity={1.5} />
      <Suspense fallback={null}>
        <SyncedModel path={modelPath} targetScale={3.5} rotationRef={rotationRef} />
      </Suspense>
    </Canvas>
  );
}

export default function Comparator() {
  const [carA, setCarA] = useState(0);
  const [carB, setCarB] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const rotationRef = useRef(0);
  const sectionRef = useRef(null);

  rotationRef.current = (rotation / 100) * Math.PI * 2;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Placeholder = () => (
    <div className="h-[400px] bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-gray-200 border-t-gray-400 rounded-full animate-spin" />
    </div>
  );

  return (
    <section ref={sectionRef} className="max-w-7xl mx-auto px-8 py-20">
      <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-3">Outil</p>
      <h2 className="text-4xl font-bold tracking-tight mb-10">Comparateur</h2>

      <div className="grid grid-cols-2 gap-8 mb-6">
        <select value={carA} onChange={(e) => setCarA(Number(e.target.value))} className="w-full p-3 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:border-gray-400">
          {cars.map((c, i) => <option key={c.id} value={i}>{c.name}</option>)}
        </select>
        <select value={carB} onChange={(e) => setCarB(Number(e.target.value))} className="w-full p-3 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:border-gray-400">
          {cars.map((c, i) => <option key={c.id} value={i}>{c.name}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {isVisible ? (
          <>
            <div className="h-[400px] bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
              <LightCanvas modelPath={cars[carA].modelPath} rotationRef={rotationRef} />
            </div>
            <div className="h-[400px] bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
              <LightCanvas modelPath={cars[carB].modelPath} rotationRef={rotationRef} />
            </div>
          </>
        ) : (
          <><Placeholder /><Placeholder /></>
        )}
      </div>

      <div className="flex items-center gap-4 mb-10">
        <span className="text-xs uppercase tracking-widest text-gray-400">Rotation</span>
        <input type="range" min="0" max="100" value={rotation} onChange={(e) => setRotation(Number(e.target.value))} className="flex-1 accent-gray-900" />
      </div>

      <div className="grid grid-cols-2 gap-8">
        {[cars[carA], cars[carB]].map((car) => (
          <div key={car.id} className="space-y-4">
            <h3 className="font-semibold text-lg">{car.name}</h3>
            <p className="text-2xl font-light">{car.price.toLocaleString("fr-FR")} €</p>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(car.specs).map(([key, value]) => (
                <div key={key} className="border border-gray-100 rounded-lg p-3">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                    {key === "year" ? "Année" : key === "engine" ? "Moteur" : key === "power" ? "Puissance" : "Transmission"}
                  </p>
                  <p className="text-sm font-medium">{value}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
