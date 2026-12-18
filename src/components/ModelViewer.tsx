
import React, { useEffect, useMemo, useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, PresentationControls } from "@react-three/drei";
import { Box3, Mesh, MeshStandardMaterial, Vector3 } from "three";

// Models come in different units (mm from CAD, metres from Blender), so fit each one to the same size.
const FIT_SIZE = 34;

type Rot = [number, number, number];

const Model = ({ modelPath, rotation, fit = FIT_SIZE }: { modelPath: string; rotation?: Rot; fit?: number }) => {
  const { scene } = useGLTF(modelPath);
  const { scale, offset } = useMemo(() => {
    // Some CAD exports arrive lying on their back; turn them upright before measuring.
    if (rotation) scene.rotation.set(...rotation);
    scene.updateMatrixWorld(true);
    // CAD exports come out fully metallic, which renders almost black without an environment map.
    scene.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        if (m instanceof MeshStandardMaterial) {
          m.metalness = Math.min(m.metalness, 0.2);
          m.roughness = Math.max(m.roughness, 0.5);
        }
      }
    });
    const box = new Box3().setFromObject(scene);
    const size = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());
    const s = fit / Math.max(size.x, size.y, size.z, 1e-6);
    return { scale: s, offset: center.multiplyScalar(-s) };
  }, [scene, rotation, fit]);
  return (
    <group position={offset}>
      <primitive object={scene} scale={scale} />
    </group>
  );
};

const FallbackModel = ({ title }: { title: string }) => {
  return (
    <group>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 1, 1]} />
        <meshStandardMaterial color="#30A5FF" />
      </mesh>
    </group>
  );
};

interface ModelViewerProps {
  modelPath: string;
  rotation?: Rot;
  fit?: number;
  title?: string;
}

const ModelViewer: React.FC<ModelViewerProps> = ({ modelPath, title = "3D Model", rotation, fit }) => {
  const [modelExists, setModelExists] = useState(true);

  useEffect(() => {
    // Check if model file exists by trying to load it
    const checkModel = async () => {
      try {
        const response = await fetch(modelPath);
        if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
          console.log("Model file not found or invalid:", modelPath);
          setModelExists(false);
        } else {
          setModelExists(true);
        }
      } catch (error) {
        console.log("Error checking model:", error);
        setModelExists(false);
      }
    };
    
    checkModel();
  }, [modelPath]);

  return (
    <div className="w-full h-[500px] bg-gradient-to-b from-gray-50 to-gray-100 rounded-lg overflow-hidden">
      <Canvas 
        shadows 
        dpr={[1, 2]} 
        camera={{ fov: 50, position: [0, 0, 40] }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={["#f8fafc"]} />
        
        {/* Reduced lighting intensity */}
        <ambientLight intensity={0.7} />
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={1.0}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight 
          position={[-10, -10, -5]} 
          intensity={0.4}
        />
        
        <PresentationControls
          global
          zoom={0.8}
          rotation={[0.45, -Math.PI / 4, 0]}
          polar={[-Math.PI, Math.PI]}
          azimuth={[-Math.PI, Math.PI]}
        >
          {modelExists ? (
            <Suspense fallback={null}>
              <Model modelPath={modelPath} rotation={rotation} fit={fit} />
            </Suspense>
          ) : (
            <FallbackModel title={title} />
          )}
        </PresentationControls>
        
        <OrbitControls 
          enableZoom={true} 
          enablePan={true} 
          enableRotate={true}
          minDistance={20}
          maxDistance={60}
        />
      </Canvas>
    </div>
  );
};

export default ModelViewer;
