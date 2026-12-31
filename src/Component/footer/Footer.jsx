// src/components/Footer/Footer.jsx

import { motion } from "framer-motion";
import { personal } from "../../data/personal";
// import { navLinks } from "../../data/navLinks";
import { navLinks } from "../../data/navlink";
// import { fadeIn } from "../../lib/animations";
import { fadeIn } from "../../lib/animation";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      variants={fadeIn}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="relative border-t border-[#A855F7]/15 px-6 py-12 md:px-16"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center">
        {/* Name */}
        <a href="#about" className="text-xl font-bold text-[#A855F7] transition hover:text-[#EC4899]">
          {personal.name}
        </a>

        {/* Quick links */}
        <ul className="flex flex-wrap justify-center gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-[#9696AC] transition hover:text-[#F0F0FA]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Copyright */}
        <p className="text-sm text-[#9696AC]">
          © {year} {personal.name}. All rights reserved.
        </p>
      </div>
    </motion.footer>
  );
}