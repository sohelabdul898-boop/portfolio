// src/components/Skills/Skills.jsx

import { useRef, useState } from "react";
import { useAnimationFrame } from "framer-motion";
import { skills } from "../../data/skills";
import { colors } from "../../constants/theme";
import useReducedMotion from "../../hooks/useReduceMotion";
import BlurBob from "../effects/BlurBob";
// import Scene from "../three/Scene";
import Scene from "../three/Scence";
import ParticleSphere from "../three/ParticleSphere";
import SectionTitle from "../ui/SectionTitle";
import SkillChip from "./SkillChip";

// Har orbit ka size aur speed (radians per second). Ring 2 ulte direction mein ghoomti hai.
const RINGS = {
  1: { rx: 44, ry: 38, speed: 0.12 },
  2: { rx: 24, ry: 20, speed: -0.2 },
};

// Har skill ko uski ring mein barabar doori par rakhna
const items = [1, 2].flatMap((ring) => {
  const list = skills.filter((s) => s.ring === ring);
  return list.map((s, i) => ({
    ...s,
    start: (i / list.length) * Math.PI * 2,
  }));
});

export default function Skills() {
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const reduced = useReducedMotion();
  const angles = useRef(items.map((i) => i.start));
  const chipRefs = useRef([]);

  pausedRef.current = paused;

  // Har frame par skill positions update hoti hain, bina React re-render ke
  useAnimationFrame((_, delta) => {
    if (pausedRef.current || reduced) return;
    const d = delta / 1000;

    items.forEach((item, i) => {
      const ring = RINGS[item.ring];
      angles.current[i] += ring.speed * d;
      const el = chipRefs.current[i];
      if (el) {
        const a = angles.current[i];
        el.style.left = `${50 + ring.rx * Math.cos(a)}%`;
        el.style.top = `${50 + ring.ry * Math.sin(a)}%`;
      }
    });
  });

  return (
    <section id="skills" className="relative min-h-screen overflow-hidden px-6 py-24 md:px-16">
      <BlurBob position={{ top: "20%", left: "60%" }} size={{ width: "30%", height: "40%" }} />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionTitle
          title="Skills"
          subtitle="A collection of my technical skills and experience honed through projects"
        />

        <div className="relative mx-auto h-[460px] w-full md:h-[600px]">
          {/* Orbit lines */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {[1, 2].map((ring) => (
              <ellipse
                key={ring}
                cx="50"
                cy="50"
                rx={RINGS[ring].rx}
                ry={RINGS[ring].ry}
                fill="none"
                stroke={colors.primary}
                strokeOpacity="0.45"
                strokeWidth="0.25"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {/* Center sphere */}
          <div className="absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 md:h-[240px] md:w-[240px]">
            <Scene>
              <ParticleSphere count={400} radius={1.2} size={0.045} />
            </Scene>
          </div>

          {/* Skill chips on orbits */}
          {items.map((item, i) => {
            const ring = RINGS[item.ring];
            const x = 50 + ring.rx * Math.cos(item.start);
            const y = 50 + ring.ry * Math.sin(item.start);
            return (
              <div
                key={item.name}
                ref={(el) => (chipRefs.current[i] = el)}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <SkillChip
                  name={item.name}
                  muted={item.ring === 2}
                  onPauseChange={setPaused}
                />
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-sm text-[#9696AC]">
          Chip par hover karein, orbit ruk jaayega.
        </p>
      </div>
    </section>
  );
}