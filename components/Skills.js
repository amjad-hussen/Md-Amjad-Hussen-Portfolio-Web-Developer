"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Skills() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const frontendSkills = [
    { name: 'HTML5', level: 'Expert' },
    { name: 'Next.JS', level: 'Intermediate' },
    { name: 'TypeScript', level: 'Intermediate' },
    { name: 'Tailwind Css', level: 'Expert' },
    { name: 'JavaScript', level: 'Expert' },
    { name: 'React.JS', level: 'Expert' }
  ];

  const backendSkills = [
    { name: 'Node.JS', level: 'Intermediate' },
    { name: 'SQL', level: 'Intermediate' },
    { name: 'Express.JS', level: 'Intermediate' },
    { name: 'NO SQL', level: 'Intermediate' },
    { name: 'MongoDB', level: 'Expert' },
    { name: 'Docker', level: 'Basic' }
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const skillItemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 }
    },
  };

  const SkillCard = ({ title, skills, delay = 0 }) => (
    <motion.div
      variants={containerVariants}
      className="glass-card rounded-[2rem] p-6 md:p-10 flex flex-col items-center gap-8 md:gap-10 hover:border-primary/40 transition-colors group"
    >
      <motion.h3 variants={skillItemVariants} className="text-xl font-headline font-bold text-on-surface group-hover:text-primary transition-colors">{title}</motion.h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 sm:gap-x-12 sm:gap-y-8 w-full">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            variants={skillItemVariants}
            whileHover={{ x: 5 }}
            className="flex gap-3"
          >
            <span className="material-symbols-outlined text-primary text-xl group-hover:scale-125 transition-transform">verified</span>
            <div>
              <h4 className="text-base font-bold text-on-surface">{skill.name}</h4>
              <p className="text-xs text-on-surface-variant/60 font-label tracking-wider uppercase">{skill.level}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="mt-40 flex flex-col items-center px-8 relative overflow-hidden">
      <motion.div
        ref={sectionRef}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1 }}
        className="text-center mb-16 space-y-3"
      >
        <h2 className="text-5xl md:text-6xl font-headline font-extrabold text-on-surface tracking-tight">Skills</h2>
        <div className="flex items-center justify-center gap-4">
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 32 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-px bg-primary/30"
          ></motion.div>
          <p className="text-primary font-headline tracking-[0.3em] uppercase text-sm font-bold">MY TECHNICAL LEVEL</p>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 32 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-px bg-primary/30"
          ></motion.div>
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid md:grid-cols-2 gap-8 w-full max-w-5xl"
      >
        <SkillCard title="Frontend Developer" skills={frontendSkills} />
        <SkillCard title="Backend Developer" skills={backendSkills} />
      </motion.div>
    </section>
  );
}
