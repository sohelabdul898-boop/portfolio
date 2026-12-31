// src/components/Work/ProjectCard.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../../lib/animation";
// import TiltCard from "../ui/TiltCard";
import TitleCard from "../UI/TitleCard"
import Card from "../ui/Card";
import Chip from "../ui/Chip";

export default function ProjectCard({ project, gradient = ["#7C3AED", "#38BDF8"] }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.div variants={fadeUp} className="h-full">
      <TitleCard className="h-full">
        <Card className="group flex h-full flex-col overflow-hidden p-0 transition duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.35)]">
          {/* Header: screenshot ya gradient placeholder */}
          <div
            className="relative h-48 overflow-hidden"
            style={{ background: `linear-gradient(180deg, ${gradient[0]}, ${gradient[1]})` }}
          >
            {!imgFailed ? (
              <img
                src={project.image}
                alt={project.title}
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-8">
                <div className="w-full rounded-lg bg-[#F0F0FA]/90 p-5 shadow-lg">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="mb-2 h-1.5 rounded-full bg-[#7C3AED] last:mb-0"
                      style={{ width: `${90 - i * 15}%` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Body */}
          <div className="flex flex-1 flex-col p-6">
            <h3 className="text-xl font-bold text-[#F0F0FA]">{project.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9696AC]">{project.description}</p>

            {/* Tags bottom par */}
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              {project.tags.map((tag) => (
                <Chip key={tag} className="px-3 py-1 text-xs">
                  {tag}
                </Chip>
              ))}
            </div>
          </div>
        </Card>
      </TitleCard>
    </motion.div>
  );
}