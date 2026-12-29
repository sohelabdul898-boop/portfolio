import * as THREE  from "three"
import { useFrame } from "@react-three/fiber"
import {colors} from "../../constants/theme.js"
import { useMemo,useRef } from "react"
import  useReducedMotion from "../../hooks/useReduceMotion.js"
export default function ParticleSphere({ count = 800, radius = 2, size = 0.035 }) {
  const group = useRef();
  const reduced = useReducedMotion();

  // Fibonacci sphere: sab points sphere par barabar door hote hain
  const positions = useMemo(() => {
    const pts = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      pts[i * 3] = Math.cos(theta) * r * radius;
      pts[i * 3 + 1] = y * radius;
      pts[i * 3 + 2] = Math.sin(theta) * r * radius;
    }
    return pts;
  }, [count, radius]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    if (!reduced) g.rotation.y += delta * 0.1;
    g.position.x = THREE.MathUtils.lerp(g.position.x, state.pointer.x * 0.3, 0.05);
    g.position.y = THREE.MathUtils.lerp(g.position.y, state.pointer.y * 0.3, 0.05);
  });

  return (
    <points ref={group}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={colors.accent} size={size} sizeAttenuation transparent opacity={0.9} />
    </points>
  );
}