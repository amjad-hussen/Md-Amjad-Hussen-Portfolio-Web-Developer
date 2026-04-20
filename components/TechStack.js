"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiNextdotjs } from "react-icons/si";

export default function TechStack() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const techs = [
    { icon: <FaReact />, name: "React" },
    { icon: <FaNodeJs />, name: "Node.js" },
    { icon: <SiMongodb />, name: "MongoDB" },
    { icon: <SiNextdotjs />, name: "Next.js" }
  ];

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    },
  };

  return (
    <section ref={containerRef} className="mt-40 flex flex-col items-center">
      <motion.div
        id="techstack"
        variants={titleVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="text-center mb-16 md:mb-20 space-y-3"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-headline font-extrabold text-on-surface tracking-tight">Technologies</h2>
        <div className="flex items-center justify-center gap-4">
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 32 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-px bg-primary/30"
          ></motion.div>
          <p className="text-primary font-headline tracking-[0.3em] uppercase text-sm font-bold">My Tech Stack</p>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 32 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-px bg-primary/30"
          ></motion.div>
        </div>
      </motion.div>

      <div className="w-full max-w-6xl space-y-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col items-center gap-10"
        >
          <motion.span
            variants={itemVariants}
            className="text-[10px] uppercase tracking-[0.4em] text-primary/60 font-bold border border-primary/20 px-4 py-1.5 rounded-full bg-primary/5"
          >
            Core Competencies
          </motion.span>

          <div className="flex flex-wrap justify-center gap-12 md:gap-20">
            {techs.map((tech) => (
              <motion.div
                key={tech.name}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="flex flex-col items-center gap-5 group"
              >
                <motion.div
                  whileHover={{
                    scale: 1.1,
                    boxShadow: "0 0 50px rgba(105, 218, 255, 0.4)",
                    borderColor: "var(--color-primary)"
                  }}
                  className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-surface-container-high border-2 border-primary/40 flex items-center justify-center transition-all duration-500 core-tech-glow relative"
                >
                  <div className="absolute inset-0 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors"></div>
                  <span className="text-4xl sm:text-5xl md:text-6xl text-primary z-10 group-hover:scale-110 transition-transform">{tech.icon}</span>
                </motion.div>
                <span className="text-sm font-headline font-bold text-on-surface uppercase tracking-widest group-hover:text-primary transition-colors">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
