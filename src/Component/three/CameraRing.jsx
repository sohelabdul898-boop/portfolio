// src/components/three/CameraRig.jsx

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import useReducedMotion from "../../hooks/useReducedMotion";

export default function CameraRig({ startZ = 6, endZ = 4, sway = 0.4 }) {
  const { camera } = useThree();
  const reduced = useReducedMotion();
  const progress = useRef(0);

  useFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight || 1;
    const target = window.scrollY / max;
    progress.current = THREE.MathUtils.lerp(progress.current, target, 0.08);

    camera.position.z = THREE.MathUtils.lerp(startZ, endZ, progress.current);
    camera.position.y = reduced ? 0 : Math.sin(progress.current * Math.PI) * sway;
    camera.lookAt(0, 0, 0);
  });

  return null;
}