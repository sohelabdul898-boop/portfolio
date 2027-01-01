// src/components/Work/Work.jsx

import { motion } from "framer-motion";
import {projects} from "../../data/projects"
import { stagger } from "../../lib/animation";
import BlurBob from "../effects/BlurBob";
import SectionTitle from "../ui/SectionTitle";
import ProjectCard from "./ProjectCard";

// Har card ka header gradient, PDF ke design jaisa
const gradients = [
  ["#7C3AED", "#38BDF8"], // purple to cyan
  ["#EC4899", "#A855F7"], // pink to purple
  ["#38BDF8", "#7C3AED"], // cyan to purple
];

export default function Work() {
  return (
    <section id="work" className="relative overflow-hidden px-6 py-24 md:px-16">
      <BlurBob position={{ top: "40%", left: "-5%" }} size={{ width: "30%", height: "40%" }} />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionTitle
          title="Projects"
          subtitle="A showcase of the projects I have built, highlighting skills and experience"
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-8 md:grid-cols-3"
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              gradient={gradients[i % gradients.length]}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
