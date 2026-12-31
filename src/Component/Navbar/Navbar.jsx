// src/components/Navbar/Navbar.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import { navLinks } from "../../data/navlink";
import useActiveSection from "../../hooks/useActiveSection";
import { fadeIn } from "../../lib/animation";

export default function Navbar() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      variants={fadeIn}
      initial="hidden"
      animate="show"
      className="fixed inset-x-0 top-0 z-50 border-b border-[#A855F7]/10 bg-[#07070F]/70 backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-16">
        {/* Logo */}
        <a href="#about" className="text-lg font-bold text-[#F0F0FA]">
          {"<sohel"}
          <span className="text-[#A855F7]">|</span>
          {"Abdul>"}
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = active === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`text-[15px] transition duration-300 hover:text-[#F0F0FA] ${
                    isActive ? "text-[#F0F0FA]" : "text-[#9696AC]"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-1.5 md:hidden"
        >
          <span className={`h-0.5 w-6 bg-[#F0F0FA] transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-[#F0F0FA] transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-[#F0F0FA] transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <ul className="flex flex-col gap-4 border-t border-[#A855F7]/10 bg-[#07070F]/95 px-6 py-6 md:hidden">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block text-lg ${
                    active === id ? "text-[#F0F0FA]" : "text-[#9696AC]"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </motion.header>
  );
}