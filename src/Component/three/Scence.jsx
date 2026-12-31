import { Canvas } from "@react-three/fiber";
export default function Scene({ children, className = "" }) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#A855F7" />
        {children}
      </Canvas>
    </div>
  );
}