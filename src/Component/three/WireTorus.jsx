// src/components/three/WireTorus.jsx

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { colors } from "../../constants/theme";
import useReducedMotion from "../../hooks/useReducedMotion";

export default function WireTorus({ radius = 1.2, tube = 0.4 }) {
  const mesh = useRef();
  const reduced = useReducedMotion();

  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m) return;
    if (!reduced) {
      m.rotation.x += delta * 0.15;
      m.rotation.y += delta * 0.2;
    }
    m.rotation.z = state.pointer.x * 0.2;
  });

  return (
    <mesh ref={mesh} rotation={[0.6, 0.4, 0]}>
      <torusGeometry args={[radius, tube, 24, 64]} />
      <meshBasicMaterial color={colors.highlight} wireframe transparent opacity={0.6} />
    </mesh>
  );
}