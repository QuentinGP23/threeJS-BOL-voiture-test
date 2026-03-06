import { Suspense, useRef, useMemo, useEffect, forwardRef, useImperativeHandle } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, ContactShadows, useGLTF, Html } from "@react-three/drei";
import * as THREE from "three";

// ─── Model Component ───
const Model = forwardRef(function Model(
  { path, autoRotate, targetScale = 3, rotationSpeed = 0.3, color, scrollY = 0, annotations = [], onAnnotationClick },
  fwdRef
) {
  const { scene } = useGLTF(path);
  const ref = useRef();

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material = child.material.clone();
      }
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
    const centerScaled = new THREE.Vector3();
    boxScaled.getCenter(centerScaled);
    ref.current.position.sub(centerScaled);
    const boxFinal = new THREE.Box3().setFromObject(ref.current);
    ref.current.position.y -= boxFinal.min.y;
  }, [clonedScene, targetScale]);

  useEffect(() => {
    if (!color || !ref.current) return;
    const paintColor = new THREE.Color(color);
    ref.current.traverse((child) => {
      if (child.isMesh && child.material) {
        const mat = child.material;
        if (
          !mat.transparent &&
          mat.name &&
          !mat.name.toLowerCase().includes("glass") &&
          !mat.name.toLowerCase().includes("window") &&
          !mat.name.toLowerCase().includes("light") &&
          !mat.name.toLowerCase().includes("chrome") &&
          !mat.name.toLowerCase().includes("wheel") &&
          !mat.name.toLowerCase().includes("tire") &&
          !mat.name.toLowerCase().includes("rubber") &&
          !mat.name.toLowerCase().includes("interior") &&
          !mat.name.toLowerCase().includes("seat")
        ) {
          if (child.geometry?.index?.count > 500) {
            mat.color.copy(paintColor);
          }
        }
      }
    });
  }, [color, clonedScene]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    if (autoRotate) {
      ref.current.rotation.y += delta * rotationSpeed;
    }
    if (scrollY !== 0) {
      ref.current.rotation.x = THREE.MathUtils.lerp(
        ref.current.rotation.x,
        scrollY * 0.0003,
        0.05
      );
    }
  });

  useImperativeHandle(fwdRef, () => ref.current, [clonedScene]);

  return (
    <group>
      <primitive ref={ref} object={clonedScene} />
      {annotations.map((ann, i) => (
        <Html key={i} position={ann.position} center distanceFactor={8} style={{ pointerEvents: "auto" }}>
          <button
            onClick={() => onAnnotationClick?.(ann)}
            className="w-6 h-6 bg-white rounded-full border-2 border-gray-900 flex items-center justify-center text-xs font-bold shadow-lg hover:scale-125 transition-transform cursor-pointer"
          >
            +
          </button>
        </Html>
      ))}
    </group>
  );
});

// ─── Camera Animator ───
function CameraAnimator({ targetPosition, targetLookAt }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(4, 2, 4));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    if (targetPosition) targetPos.current.set(...targetPosition);
    if (targetLookAt) targetLook.current.set(...targetLookAt);
  }, [targetPosition, targetLookAt]);

  useFrame(() => {
    camera.position.lerp(targetPos.current, 0.05);
    camera.lookAt(targetLook.current);
    camera.updateProjectionMatrix();
  });

  return null;
}

// ─── Ground ───
function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
      <planeGeometry args={[50, 50]} />
      <meshStandardMaterial color="#f5f5f5" metalness={0.1} roughness={0.8} transparent opacity={0.6} />
    </mesh>
  );
}

// ─── Main Viewer ───
export default function CarViewer3D({
  modelPath,
  autoRotate = true,
  controls = false,
  className = "",
  cameraPosition = [3, 1.5, 3],
  fov = 40,
  targetScale = 3,
  rotationSpeed = 0.3,
  color,
  scrollY = 0,
  showGround = false,
  annotations = [],
  onAnnotationClick,
  cameraPreset,
  modelRef,
  dpr = 1.5,
  frameloop = "always",
}) {
  const presetPositions = {
    front: { pos: [0, 1.5, 5], look: [0, 0.5, 0] },
    rear: { pos: [0, 1.5, -5], look: [0, 0.5, 0] },
    side: { pos: [5, 1, 0], look: [0, 0.5, 0] },
    top: { pos: [0, 6, 0.1], look: [0, 0, 0] },
  };

  const preset = cameraPreset ? presetPositions[cameraPreset] : null;

  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: cameraPosition, fov }}
        dpr={dpr}
        frameloop={frameloop}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 5]} intensity={2} />
        <directionalLight position={[-10, 5, -5]} intensity={1} />
        <hemisphereLight skyColor={0xffffff} groundColor={0xeeeeee} intensity={0.6} />

        <Suspense fallback={null}>
          <Model
            ref={modelRef}
            path={modelPath}
            autoRotate={autoRotate}
            targetScale={targetScale}
            rotationSpeed={rotationSpeed}
            color={color}
            scrollY={scrollY}
            annotations={annotations}
            onAnnotationClick={onAnnotationClick}
          />
        </Suspense>

        {showGround && (
          <>
            <Ground />
            <ContactShadows position={[0, 0, 0]} opacity={0.3} scale={10} blur={2} far={4} frames={1} />
          </>
        )}

        {preset && <CameraAnimator targetPosition={preset.pos} targetLookAt={preset.look} />}

        {controls && (
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={1.5}
            maxDistance={12}
            target={[0, 0.5, 0]}
            enableDamping
            dampingFactor={0.05}
          />
        )}
      </Canvas>
    </div>
  );
}
