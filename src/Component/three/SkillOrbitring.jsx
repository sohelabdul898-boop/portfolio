import { useMemo,useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {Line} from "@react-three/drei"
import { colors } from "../../constants/theme";
import useReducedMotion from "../../hooks/useReducedMotion";
function ellipsePoints(rx, ry, segments = 128) {
  return Array.from({ length: segments + 1 }, (_, i) => {
    const t = (i / segments) * Math.PI * 2;
    return [Math.cos(t) * rx, Math.sin(t) * ry, 0];
  });
}

export default function SkillOrbitRings({ paused = false, speed = 0.15 }) {
  const group = useRef();
  const reduced = useReducedMotion();
  const outer = useMemo(() => ellipsePoints(3.2, 1.4), []);
  const inner = useMemo(() => ellipsePoints(2.1, 0.9), []);

  useFrame((_, delta) => {
    if (group.current && !paused && !reduced) group.current.rotation.y += delta * speed;
  });

  return (
    <group rotation={[Math.PI / 2.6, 0, 0.2]}>
      <group ref={group}>
        <Line points={outer} color={colors.primary} lineWidth={1} transparent opacity={0.5} />
        <Line points={inner} color={colors.primary} lineWidth={1} transparent opacity={0.4} />
      </group>
    </group>
  );
}