// src/components/three/DnaHelix.jsx

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { colors } from "../../constants/theme";
import useReducedMotion from "../../hooks/useReducedMotion";

export default function DnaHelix({
  height = 6,
  radius = 0.6,
  turns = 4,
  count = 200,
  paused = false,
}) {
  const group = useRef();
  const reduced = useReducedMotion();

  const { strandA, strandB } = useMemo(() => {
    const a = new Float32Array(count * 3);
    const b = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const p = i / (count - 1);
      const t = p * turns * Math.PI * 2;
      const y = (p - 0.5) * height;
      a.set([Math.cos(t) * radius, y, Math.sin(t) * radius], i * 3);
      b.set([Math.cos(t + Math.PI) * radius, y, Math.sin(t + Math.PI) * radius], i * 3);
    }
    return { strandA: a, strandB: b };
  }, [count, height, radius, turns]);

  useFrame((_, delta) => {
    if (group.current && !paused && !reduced) group.current.rotation.y += delta * 0.3;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[strandA, 3]} />
        </bufferGeometry>
        <pointsMaterial color={colors.cyan} size={0.08} sizeAttenuation />
      </points>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[strandB, 3]} />
        </bufferGeometry>
        <pointsMaterial color={colors.cyan} size={0.08} sizeAttenuation />
      </points>
    </group>
  );
}