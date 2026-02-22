"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject
} from "react";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Html, OrbitControls, useGLTF } from "@react-three/drei";
import gsap from "gsap";
import * as THREE from "three";

import { Phase } from "@/lib/experience-context";
import type { BikeType, RenderMode } from "@/lib/models";

import { Loader } from "./Loader";

type IntroValues = {
  bikeX: number;
  cameraZ: number;
};

type BikeCanvasProps = {
  modelPath?: string;
  renderMode: RenderMode;
  bikeType: BikeType;
  selectedColor: string;
  phase: Phase;
  introValuesRef: MutableRefObject<IntroValues>;
  isMobile: boolean;
};

type BikeModelProps = {
  selectedColor: string;
  onReady: () => void;
};

type BikeGLBProps = BikeModelProps & {
  modelPath: string;
};

type BikeVariant = {
  wheelRadius: number;
  wheelThickness: number;
  wheelBase: number;
  frameLength: number;
  frameHeight: number;
  tankLength: number;
  tankRadiusTop: number;
  tankRadiusBottom: number;
  seatLength: number;
  seatLift: number;
  tailHeight: number;
  handlebarWidth: number;
  forkTilt: number;
  frontOverhang: number;
  hasFairing: boolean;
  hasWindshield: boolean;
  hasCrashGuard: boolean;
};

const bikeVariantConfig: Record<BikeType, BikeVariant> = {
  sport: {
    wheelRadius: 0.37,
    wheelThickness: 0.08,
    wheelBase: 1.72,
    frameLength: 1.48,
    frameHeight: 0.25,
    tankLength: 0.74,
    tankRadiusTop: 0.25,
    tankRadiusBottom: 0.19,
    seatLength: 0.54,
    seatLift: 0.14,
    tailHeight: 0.2,
    handlebarWidth: 0.52,
    forkTilt: -0.34,
    frontOverhang: 0.24,
    hasFairing: true,
    hasWindshield: false,
    hasCrashGuard: false
  },
  street: {
    wheelRadius: 0.38,
    wheelThickness: 0.09,
    wheelBase: 1.7,
    frameLength: 1.42,
    frameHeight: 0.27,
    tankLength: 0.66,
    tankRadiusTop: 0.23,
    tankRadiusBottom: 0.2,
    seatLength: 0.56,
    seatLift: 0.11,
    tailHeight: 0.15,
    handlebarWidth: 0.62,
    forkTilt: -0.22,
    frontOverhang: 0.2,
    hasFairing: false,
    hasWindshield: false,
    hasCrashGuard: true
  },
  adventure: {
    wheelRadius: 0.43,
    wheelThickness: 0.1,
    wheelBase: 1.84,
    frameLength: 1.56,
    frameHeight: 0.29,
    tankLength: 0.72,
    tankRadiusTop: 0.25,
    tankRadiusBottom: 0.21,
    seatLength: 0.6,
    seatLift: 0.18,
    tailHeight: 0.18,
    handlebarWidth: 0.68,
    forkTilt: -0.18,
    frontOverhang: 0.28,
    hasFairing: false,
    hasWindshield: true,
    hasCrashGuard: true
  },
  cruiser: {
    wheelRadius: 0.39,
    wheelThickness: 0.095,
    wheelBase: 2.02,
    frameLength: 1.72,
    frameHeight: 0.22,
    tankLength: 0.84,
    tankRadiusTop: 0.24,
    tankRadiusBottom: 0.2,
    seatLength: 0.68,
    seatLift: 0.04,
    tailHeight: 0.1,
    handlebarWidth: 0.66,
    forkTilt: -0.12,
    frontOverhang: 0.36,
    hasFairing: false,
    hasWindshield: false,
    hasCrashGuard: true
  },
  retro: {
    wheelRadius: 0.4,
    wheelThickness: 0.09,
    wheelBase: 1.78,
    frameLength: 1.52,
    frameHeight: 0.25,
    tankLength: 0.78,
    tankRadiusTop: 0.24,
    tankRadiusBottom: 0.2,
    seatLength: 0.58,
    seatLift: 0.09,
    tailHeight: 0.12,
    handlebarWidth: 0.6,
    forkTilt: -0.2,
    frontOverhang: 0.26,
    hasFairing: false,
    hasWindshield: false,
    hasCrashGuard: true
  }
};

function applyColorTween(materials: THREE.MeshStandardMaterial[], selectedColor: string) {
  const targetColor = new THREE.Color(selectedColor);
  const tweens = materials.map((material) =>
    gsap.to(material.color, {
      duration: 0.7,
      r: targetColor.r,
      g: targetColor.g,
      b: targetColor.b,
      ease: "power2.out",
      overwrite: "auto"
    })
  );

  return () => {
    tweens.forEach((tween) => tween.kill());
  };
}

function BikeGLB({ modelPath, selectedColor, onReady }: BikeGLBProps) {
  const gltf = useGLTF(modelPath);
  const model = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  const materialsRef = useRef<THREE.MeshStandardMaterial[]>([]);

  useEffect(() => {
    materialsRef.current = [];

    model.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) {
        return;
      }

      node.castShadow = true;
      node.receiveShadow = true;

      const materials = Array.isArray(node.material) ? node.material : [node.material];
      materials.forEach((material) => {
        if (!(material instanceof THREE.MeshStandardMaterial)) {
          return;
        }
        material.metalness = 0.62;
        material.roughness = 0.28;
        materialsRef.current.push(material);
      });
    });

    onReady();
  }, [model, onReady]);

  useEffect(() => applyColorTween(materialsRef.current, selectedColor), [selectedColor]);

  return <primitive object={model} />;
}

function ProceduralBike({ selectedColor, bikeType, onReady }: BikeModelProps & { bikeType: BikeType }) {
  const fairingMaterial = useRef<THREE.MeshStandardMaterial>(null);
  const tankMaterial = useRef<THREE.MeshStandardMaterial>(null);
  const tailMaterial = useRef<THREE.MeshStandardMaterial>(null);

  const variant = bikeVariantConfig[bikeType];
  const rearWheelX = -variant.wheelBase / 2;
  const frontWheelX = variant.wheelBase / 2;
  const wheelY = -0.52 + (bikeType === "adventure" ? 0.05 : 0);
  const frameY = -0.02 + (bikeType === "adventure" ? 0.06 : 0);

  useEffect(() => {
    onReady();
  }, [onReady]);

  useEffect(() => {
    const materials = [fairingMaterial.current, tankMaterial.current, tailMaterial.current].filter(
      (material): material is THREE.MeshStandardMaterial => Boolean(material)
    );
    return applyColorTween(materials, selectedColor);
  }, [selectedColor]);

  return (
    <group>
      <mesh castShadow receiveShadow position={[0, frameY, 0]}>
        <boxGeometry args={[variant.frameLength, variant.frameHeight, 0.34]} />
        <meshStandardMaterial ref={fairingMaterial} color={selectedColor} metalness={0.68} roughness={0.3} />
      </mesh>

      <mesh castShadow receiveShadow position={[0.08, frameY + 0.26, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[variant.tankRadiusTop, variant.tankRadiusBottom, variant.tankLength, 30]} />
        <meshStandardMaterial ref={tankMaterial} color={selectedColor} metalness={0.62} roughness={0.32} />
      </mesh>

      <mesh castShadow receiveShadow position={[-0.2, frameY + 0.31 + variant.seatLift, 0]}>
        <boxGeometry args={[variant.seatLength, 0.14, 0.32]} />
        <meshStandardMaterial color="#1a1f2a" metalness={0.2} roughness={0.76} />
      </mesh>

      <mesh castShadow receiveShadow position={[-0.56, frameY + 0.22 + variant.tailHeight, 0]}>
        <boxGeometry args={[0.4, 0.14, 0.3]} />
        <meshStandardMaterial ref={tailMaterial} color={selectedColor} metalness={0.52} roughness={0.35} />
      </mesh>

      <mesh castShadow receiveShadow position={[0.06, frameY - 0.06, 0]}>
        <boxGeometry args={[0.58, 0.22, 0.28]} />
        <meshStandardMaterial color="#c3ccd8" metalness={0.2} roughness={0.58} />
      </mesh>

      <mesh castShadow receiveShadow position={[0.31, frameY + 0.42, 0]}>
        <boxGeometry args={[0.24, 0.08, variant.handlebarWidth]} />
        <meshStandardMaterial color="#cbd3df" metalness={0.25} roughness={0.5} />
      </mesh>

      <mesh castShadow receiveShadow position={[frontWheelX + variant.frontOverhang, frameY + 0.18, 0]}>
        <sphereGeometry args={[0.1, 18, 18]} />
        <meshStandardMaterial color="#e7edf9" metalness={0.15} roughness={0.45} />
      </mesh>

      <group position={[frontWheelX - 0.08, frameY + 0.05, 0]} rotation={[0, 0, variant.forkTilt]}>
        <mesh castShadow receiveShadow position={[0, 0.22, 0.09]}>
          <cylinderGeometry args={[0.025, 0.03, 0.54, 18]} />
          <meshStandardMaterial color="#d8deea" metalness={0.3} roughness={0.45} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, 0.22, -0.09]}>
          <cylinderGeometry args={[0.025, 0.03, 0.54, 18]} />
          <meshStandardMaterial color="#d8deea" metalness={0.3} roughness={0.45} />
        </mesh>
      </group>

      <mesh castShadow receiveShadow position={[rearWheelX + 0.18, frameY - 0.02, 0.2]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 0.66, 24]} />
        <meshStandardMaterial color="#b4bcc9" metalness={0.2} roughness={0.52} />
      </mesh>

      {variant.hasCrashGuard ? (
        <mesh castShadow receiveShadow position={[0.08, frameY + 0.02, 0]}>
          <torusGeometry args={[0.24, 0.03, 18, 32]} />
          <meshStandardMaterial color="#bdc6d3" metalness={0.22} roughness={0.48} />
        </mesh>
      ) : null}

      {variant.hasFairing ? (
        <mesh castShadow receiveShadow position={[0.58, frameY + 0.24, 0]}>
          <coneGeometry args={[0.18, 0.42, 24]} />
          <meshStandardMaterial color={selectedColor} metalness={0.68} roughness={0.3} />
        </mesh>
      ) : null}

      {variant.hasWindshield ? (
        <mesh castShadow receiveShadow position={[0.6, frameY + 0.54, 0]} rotation={[0, 0, -0.25]}>
          <boxGeometry args={[0.18, 0.24, 0.02]} />
          <meshStandardMaterial color="#a5d8ff" transparent opacity={0.42} metalness={0.1} roughness={0.08} />
        </mesh>
      ) : null}

      {bikeType === "adventure" ? (
        <>
          <mesh castShadow receiveShadow position={[-0.35, frameY + 0.12, 0.28]}>
            <boxGeometry args={[0.32, 0.2, 0.16]} />
            <meshStandardMaterial color="#b0bac7" metalness={0.18} roughness={0.52} />
          </mesh>
          <mesh castShadow receiveShadow position={[-0.35, frameY + 0.12, -0.28]}>
            <boxGeometry args={[0.32, 0.2, 0.16]} />
            <meshStandardMaterial color="#b0bac7" metalness={0.18} roughness={0.52} />
          </mesh>
        </>
      ) : null}

      <mesh castShadow receiveShadow position={[rearWheelX, wheelY, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[variant.wheelRadius, variant.wheelThickness, 28, 58]} />
        <meshStandardMaterial color="#171a22" metalness={0.24} roughness={0.84} />
      </mesh>
      <mesh castShadow receiveShadow position={[frontWheelX, wheelY, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[variant.wheelRadius, variant.wheelThickness, 28, 58]} />
        <meshStandardMaterial color="#171a22" metalness={0.24} roughness={0.84} />
      </mesh>

      <mesh castShadow receiveShadow position={[rearWheelX, wheelY, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[variant.wheelRadius * 0.63, variant.wheelRadius * 0.63, 0.04, 28]} />
        <meshStandardMaterial color="#a9b2c2" metalness={0.25} roughness={0.56} />
      </mesh>
      <mesh castShadow receiveShadow position={[frontWheelX, wheelY, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[variant.wheelRadius * 0.6, variant.wheelRadius * 0.6, 0.04, 28]} />
        <meshStandardMaterial color="#a9b2c2" metalness={0.25} roughness={0.56} />
      </mesh>
    </group>
  );
}

function CanvasFallback({ onLoadingChange }: { onLoadingChange: (value: boolean) => void }) {
  useEffect(() => {
    onLoadingChange(true);
    return () => onLoadingChange(false);
  }, [onLoadingChange]);

  return (
    <Html center>
      <div className="rounded-xl border border-slate-100/30 bg-slate-900/80 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-slate-100/85">
        Loading Model
      </div>
    </Html>
  );
}

type SceneContentProps = {
  modelPath?: string;
  shouldUseGLB: boolean;
  selectedColor: string;
  bikeType: BikeType;
  phase: Phase;
  introValuesRef: MutableRefObject<IntroValues>;
  isMobile: boolean;
  modelAvailable: boolean;
  onModelReady: () => void;
};

function SceneContent({
  modelPath,
  shouldUseGLB,
  selectedColor,
  bikeType,
  phase,
  introValuesRef,
  isMobile,
  modelAvailable,
  onModelReady
}: SceneContentProps) {
  const bikeGroupRef = useRef<THREE.Group>(null);
  const lookAt = useMemo(() => new THREE.Vector3(0, 0.12, 0), []);

  useEffect(() => {
    if (phase !== Phase.INTRO || !bikeGroupRef.current) {
      return;
    }
    bikeGroupRef.current.position.x = introValuesRef.current.bikeX / 100;
  }, [phase, introValuesRef]);

  useFrame((state, delta) => {
    const targetX = phase === Phase.INTRO ? introValuesRef.current.bikeX / 100 : 0;
    const targetCameraZ =
      phase === Phase.INTRO
        ? introValuesRef.current.cameraZ
        : phase === Phase.VIEW_360
          ? isMobile
            ? 5.6
            : 4.9
          : isMobile
            ? 5.9
            : 5.2;

    if (bikeGroupRef.current) {
      bikeGroupRef.current.position.x = THREE.MathUtils.damp(bikeGroupRef.current.position.x, targetX, 4.8, delta);
      bikeGroupRef.current.rotation.y = THREE.MathUtils.damp(
        bikeGroupRef.current.rotation.y,
        phase === Phase.VIEW_360 ? Math.PI * 0.94 : Math.PI,
        3.6,
        delta
      );
    }

    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetCameraZ, 4.6, delta);
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      phase === Phase.VIEW_360 ? 1.3 : 1.1,
      4.1,
      delta
    );
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, 0, 3.8, delta);
    state.camera.lookAt(lookAt);
  });

  return (
    <>
      {!isMobile ? <Environment preset="city" /> : null}
      <group ref={bikeGroupRef} position={[0, -0.58, 0]}>
        {shouldUseGLB && modelAvailable && modelPath ? (
          <BikeGLB modelPath={modelPath} selectedColor={selectedColor} onReady={onModelReady} />
        ) : (
          <ProceduralBike selectedColor={selectedColor} bikeType={bikeType} onReady={onModelReady} />
        )}
      </group>

      <spotLight
        position={[0, 6, 0]}
        intensity={7.5}
        angle={0.38}
        penumbra={0.55}
        color="#dbe7ff"
        castShadow={!isMobile}
        shadow-mapSize-width={isMobile ? 1024 : 2048}
        shadow-mapSize-height={isMobile ? 1024 : 2048}
      />
      <ambientLight intensity={0.7} color="#d4ddff" />
      <directionalLight position={[-4, 3.5, 3]} intensity={0.58} color="#9bc8ff" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.08, 0]} receiveShadow>
        <planeGeometry args={[45, 45]} />
        <shadowMaterial transparent opacity={0.22} />
      </mesh>

      {!isMobile ? (
        <ContactShadows
          position={[0, -1.06, 0]}
          opacity={0.52}
          scale={9.6}
          blur={2.4}
          far={7.4}
          color="#000000"
        />
      ) : null}

      <OrbitControls
        enabled={phase === Phase.VIEW_360}
        enablePan={false}
        enableZoom={true}
        minDistance={3.8}
        maxDistance={7.5}
        minPolarAngle={Math.PI / 3.9}
        maxPolarAngle={Math.PI / 1.72}
        autoRotate={phase === Phase.VIEW_360}
        autoRotateSpeed={0.82}
      />
    </>
  );
}

export function BikeCanvas({
  modelPath,
  renderMode,
  bikeType,
  selectedColor,
  phase,
  introValuesRef,
  isMobile
}: BikeCanvasProps) {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [modelAvailable, setModelAvailable] = useState<boolean>(false);
  const [modelCheckDone, setModelCheckDone] = useState<boolean>(false);
  const shouldUseGLB = renderMode === "glb" && Boolean(modelPath);

  useEffect(() => {
    let active = true;
    setModelCheckDone(false);
    setIsLoading(true);

    if (!shouldUseGLB || !modelPath) {
      setModelAvailable(false);
      setModelCheckDone(true);
      return;
    }

    fetch(modelPath, { method: "HEAD" })
      .then((response) => {
        if (!active) {
          return;
        }
        setModelAvailable(response.ok);
        setModelCheckDone(true);
      })
      .catch(() => {
        if (!active) {
          return;
        }
        setModelAvailable(false);
        setModelCheckDone(true);
      });

    return () => {
      active = false;
    };
  }, [modelPath, shouldUseGLB]);

  const handleModelReady = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <div className="absolute inset-0">
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.15] : [1, 2]}
        camera={{ position: [0, 1.1, 7.2], fov: isMobile ? 44 : 37 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#05070b"]} />
        <fog attach="fog" args={["#05070b", 6.5, 16]} />

        {modelCheckDone ? (
          <Suspense fallback={<CanvasFallback onLoadingChange={setIsLoading} />}>
            <SceneContent
              modelPath={modelPath}
              shouldUseGLB={shouldUseGLB}
              selectedColor={selectedColor}
              bikeType={bikeType}
              phase={phase}
              introValuesRef={introValuesRef}
              isMobile={isMobile}
              modelAvailable={modelAvailable}
              onModelReady={handleModelReady}
            />
          </Suspense>
        ) : null}
      </Canvas>

      <Loader visible={isLoading} />
    </div>
  );
}
