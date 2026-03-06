import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

function SnapshotModel({ path, onReady }) {
  const { scene } = useGLTF(path);
  const ref = useRef();
  const { gl, scene: threeScene, camera } = useThree();
  const frameCount = useRef(0);

  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    if (!ref.current) return;
    const box = new THREE.Box3().setFromObject(ref.current);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    ref.current.scale.setScalar(4 / maxDim);
    const boxScaled = new THREE.Box3().setFromObject(ref.current);
    const center = new THREE.Vector3();
    boxScaled.getCenter(center);
    ref.current.position.sub(center);
    const boxFinal = new THREE.Box3().setFromObject(ref.current);
    ref.current.position.y -= boxFinal.min.y;
  }, [clonedScene]);

  useFrame(() => {
    frameCount.current++;
    // Wait a few frames for textures to load, then capture
    if (frameCount.current === 5) {
      gl.render(threeScene, camera);
      const dataUrl = gl.domElement.toDataURL("image/png");
      onReady(dataUrl);
    }
  });

  return <primitive ref={ref} object={clonedScene} />;
}

export default function CarSnapshot({ modelPath, className = "" }) {
  const [imageUrl, setImageUrl] = useState(null);
  const [shouldRender, setShouldRender] = useState(false);
  const containerRef = useRef(null);

  // Lazy: only start rendering when near viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleReady = useCallback((dataUrl) => {
    setImageUrl(dataUrl);
  }, []);

  return (
    <div ref={containerRef} className={`w-full h-full ${className}`}>
      {imageUrl ? (
        <img
          src={imageUrl}
          alt=""
          className="w-full h-full object-contain"
        />
      ) : shouldRender ? (
        <>
          {/* Hidden Canvas — renders a single snapshot then gets replaced by the image */}
          <div className="w-full h-full" style={{ opacity: 0, position: "absolute" }}>
            <Canvas
              camera={{ position: [3, 1.2, 3], fov: 35 }}
              dpr={1.5}
              gl={{
                preserveDrawingBuffer: true,
                antialias: true,
                alpha: true,
                powerPreference: "high-performance",
              }}
              style={{ background: "transparent" }}
            >
              <ambientLight intensity={1} />
              <directionalLight position={[10, 10, 5]} intensity={2} />
              <directionalLight position={[-5, 5, -5]} intensity={0.8} />
              <SnapshotModel path={modelPath} onReady={handleReady} />
            </Canvas>
          </div>
          {/* Loading placeholder */}
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-gray-200 border-t-gray-400 rounded-full animate-spin" />
          </div>
        </>
      ) : (
        <div className="w-full h-full bg-gray-50" />
      )}
    </div>
  );
}
