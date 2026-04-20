"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiUser, FiCpu, FiZap, FiAward, FiLayers, FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About Me", href: "#about", icon: <FiUser />, color: "#FF6EB4" },
    { name: "Technologies", href: "#techstack", icon: <FiCpu />, color: "#69DAFF" },
    { name: "Skills", href: "#skills", icon: <FiZap />, color: "#FFD700" },
    { name: "Qualification", href: "#qualification", icon: <FiAward />, color: "#ADFF2F" },
    { name: "Projects", href: "#projects", icon: <FiLayers />, color: "#00BFFF" }
  ];

  return (
    // Changed to absolute so it scrolls away with the page
    <div className="absolute top-0 w-full z-[100] px-4 md:px-8 py-6 md:py-10 flex justify-center items-center">
      <div className="max-w-7xl w-full flex justify-between items-center bg-transparent">

        {/* Modern Logo Styling */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2 md:gap-3 group cursor-pointer"
        >
          <div className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-2 border-dashed border-primary/30 rounded-xl"
            />
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 text-primary font-black text-xl group-hover:bg-primary group-hover:text-on-primary transition-all duration-500">
              A
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-black tracking-widest text-on-surface group-hover:text-primary transition-colors">AMJAD</span>
            <span className="text-[8px] md:text-[10px] font-bold tracking-[0.4em] text-primary/60 -mt-1">HUSSEN</span>
          </div>
        </motion.div>

        {/* Links in a single Bordered Container */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, filter: "blur(10px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="hidden lg:flex items-center gap-1 p-2 border border-outline-variant/20 rounded-2xl bg-surface/5 backdrop-blur-sm shadow-xl"
        >
          {navLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              whileHover={{ y: -2 }}
              className="relative px-5 py-2.5 rounded-xl flex items-center gap-3 text-slate-300 hover:text-white transition-all group overflow-hidden"
            >
              <span style={{ color: link.color }} className="text-lg transition-transform group-hover:scale-125 duration-300">
                {link.icon}
              </span>
              <span className="font-headline text-xs font-bold tracking-widest uppercase">{link.name}</span>

              <motion.span
                className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"
                layoutId="nav-hover-bg"
              />
            </motion.a>
          ))}
        </motion.div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="w-12 h-12 flex items-center justify-center rounded-xl border border-outline-variant/20 text-primary bg-surface/5"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </motion.button>
        </div>

      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-full left-4 right-4 mt-4 glass-card border border-primary/20 rounded-3xl p-6 lg:hidden z-[101]"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-4 p-4 rounded-2xl hover:bg-primary/10 transition-all group"
                >
                  <span style={{ color: link.color }} className="text-xl">{link.icon}</span>
                  <span className="font-headline font-bold text-lg text-on-surface">{link.name}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
