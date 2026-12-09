import { Canvas } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { THEME } from '@/config/theme';

/**
 * Lightweight Three.js atmospheric layer: drifting golden hill-country dust motes.
 * Lazy-loaded via React.lazy() only on capable desktop viewports when reduced motion is off.
 */
export default function HeroParticles() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[4] opacity-70"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <Sparkles
          count={46}
          scale={[10, 6, 4]}
          size={2.4}
          speed={0.28}
          opacity={0.55}
          color={THEME.colors.goldLight}
        />
      </Canvas>
    </div>
  );
}
