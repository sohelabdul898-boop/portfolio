// src/components/About/About.jsx

import { motion } from "framer-motion";
import { personal } from "../../data/personal";
import { stagger,fadeUp } from "../../lib/animation";
import BlurBob from "../effects/BlurBob";
// import Scene from "../three/Scene";
import Scene from "../three/Scence";
import ParticleSphere from "../three/ParticleSphere";
import Button from "../ui/Button";
import HeroStat from "./HeroStat";

export default function About() {
  return (
    <section id="about" className="relative min-h-screen overflow-hidden">
      <BlurBob position={{ top: "30%", left: "15%" }} size={{ width: "35%", height: "45%" }} />

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 pb-16 pt-32 md:grid-cols-2 md:px-16">
        {/* Left: text */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="relative z-10"
        >
          <motion.p variants={fadeUp} className="text-2xl text-[#9696AC] md:text-3xl">
            Hi, I am
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-2 text-5xl font-bold leading-[1.05] tracking-tight text-[#F0F0FA] sm:text-6xl lg:text-7xl"
          >
            {personal.name}
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 text-2xl text-[#F0F0FA]">
            I am a{" "}
            <span className="font-bold text-[#A855F7]">{personal.heroRole}</span>
          </motion.p>

          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg leading-relaxed text-[#9696AC]">
            {personal.intro}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10">
            <Button variant="outline" href="#work">
              View Projects
            </Button>
          </motion.div>

          <motion.div variants={stagger} className="mt-14 flex flex-wrap gap-10 md:gap-14">
            {personal.stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp}>
                <HeroStat value={stat.value} label={stat.label} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: particle sphere (mouse ke saath parallax) */}
        <div className="relative h-[420px] md:h-[620px]">
          <Scene>
            <ParticleSphere />
          </Scene>
        </div>
      </div>
    </section>
  );
}