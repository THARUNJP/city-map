"use client";

import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";
import * as THREE from "three";

/* ----------------------------------------
   Types
---------------------------------------- */

interface CityProps {
  index: number;
}

interface ModelProps {
  path: string;
  position?: [number, number, number];
  scale?: number;
}

/* ----------------------------------------
   Rotation Angles (6 sides)
---------------------------------------- */

const angles: number[] = [
  0,
  Math.PI / 3,
  (2 * Math.PI) / 3,
  Math.PI,
  (4 * Math.PI) / 3,
  (5 * Math.PI) / 3,
];

/* ----------------------------------------
   Reusable Model Loader
---------------------------------------- */

function Model({ path, position = [0, 0, 0], scale = 1 }: ModelProps) {
  const { scene } = useGLTF(path);

  return <primitive object={scene} position={position} scale={scale} />;
}

/* ----------------------------------------
   Main City Component
---------------------------------------- */

export default function City({ index }: CityProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { camera } = useThree() as {
    camera: THREE.PerspectiveCamera;
  };

  /* -------------------------------
     Smooth Rotation
  -------------------------------- */

  useFrame(() => {
    if (!groupRef.current) return;

    let current = groupRef.current.rotation.y;
    let target = angles[index];

    // Normalize both to 0 → 2PI
    current = THREE.MathUtils.euclideanModulo(current, Math.PI * 2);

    target = THREE.MathUtils.euclideanModulo(target, Math.PI * 2);

    // Shortest path
    let delta = target - current;

    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;

    groupRef.current.rotation.y += delta * 0.08;
  });

  /* -------------------------------
     Auto Fit + Center Camera
  -------------------------------- */

  useEffect(() => {
    if (!groupRef.current) return;

    // Compute bounding box
    const box = new THREE.Box3().setFromObject(groupRef.current);

    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    // Move group to center
    groupRef.current.position.x -= center.x;
    groupRef.current.position.y -= center.y;
    groupRef.current.position.z -= center.z;

    // Recompute after centering
    const newBox = new THREE.Box3().setFromObject(groupRef.current);
    const newSize = newBox.getSize(new THREE.Vector3());

    const maxDim = Math.max(newSize.x, newSize.y, newSize.z);

    const fov = (camera.fov * Math.PI) / 180;

    let cameraZ = maxDim / Math.sin(fov / 2);

    cameraZ *= 0.4; // margin

    // Set camera
    camera.position.set(0, maxDim * 0.5, cameraZ);

    camera.lookAt(0, 0, 0);

    camera.near = cameraZ / 100;
    camera.far = cameraZ * 100;

    camera.updateProjectionMatrix();
  }, [camera]);

  /* -------------------------------
     Render
  -------------------------------- */

  return (
    <>
      {/* Skybox */}
      <Environment
        files={[
          "/models/cubemaps1/Sky_Space_Nebula_BlueRed_Cam_2_Left+X.png", // +X
          "/models/cubemaps1/Sky_Space_Nebula_BlueRed_Cam_3_Right-X.png", // -X
          "/models/cubemaps1/Sky_Space_Nebula_BlueRed_Cam_4_Up+Y.png", // +Y
          "/models/cubemaps1/Sky_Space_Nebula_BlueRed_Cam_5_Down-Y.png", // -Y
          "/models/cubemaps1/Sky_Space_Nebula_BlueRed_Cam_0_Front+Z.png", // +Z
          "/models/cubemaps1/Sky_Space_Nebula_BlueRed_Cam_1_Back-Z.png", // -Z
        ]}
        background
      />

      {/* City Group */}
      <group ref={groupRef}>
        {/* Base */}
        <Model path="/models/map.glb" />

        {/* Buildings */}
        <Model path="/models/centerCrystal.glb" />
        <Model path="/models/darkTower.glb" />
        <Model path="/models/fireTower.glb" />
        <Model path="/models/waterTower.glb" />
        <Model path="/models/windTower.glb" />
        <Model path="/models/lightTower.glb" />

        {/* Units */}
        <Model path="/models/golem.glb" />

        {/* Defense */}
        <Model path="/models/ballista.glb" />
        <Model path="/models/stoneThrower.glb" />
        <Model path="/models/wallGate.glb" />
        <Model path="/models/barrack.glb" />
      </group>
    </>
  );
}

/* ----------------------------------------
   Preload (Performance)
---------------------------------------- */

useGLTF.preload("/models/map.glb");
useGLTF.preload("/models/centerCrystal.glb");
useGLTF.preload("/models/darkTower.glb");
useGLTF.preload("/models/fireTower.glb");
useGLTF.preload("/models/waterTower.glb");
useGLTF.preload("/models/windTower.glb");
useGLTF.preload("/models/lightTower.glb");
useGLTF.preload("/models/golem.glb");
useGLTF.preload("/models/ballista.glb");
useGLTF.preload("/models/stoneThrower.glb");
useGLTF.preload("/models/wallGate.glb");
useGLTF.preload("/models/barrack.glb");
