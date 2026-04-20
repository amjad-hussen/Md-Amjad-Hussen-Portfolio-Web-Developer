"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Qualification() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const experienceItems = [
    { title: 'Jr Penetration Tester', role: 'Byte Capsule - Internship Program ', date: 'April 2025 - June 2025' },
    { title: 'MERN Stack Developer', role: 'Personal Projects', date: '2025 - Present' },
    { title: 'Full Stack Developer (MERN)', role: 'Self-Learning & Personal Projects', date: '2025 - Present' }
  ];

  const educationItems = [
    { title: 'Higher Secondary Certificate', role: 'Sreemangal Govt. College', date: '2019 - 2021' },
    { title: 'Cyber Security & Ethical Hacking', role: 'Byte Capsule', date: '2025' },
    { title: 'MERN Stack Developer', role: 'Programming Hero', date: '2025 - 2026' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
  };

  const TimelineSection = ({ title, icon, items }) => (
    <div className="flex flex-col gap-10">
      <div className="flex items-center gap-4 px-6">
        <span className="material-symbols-outlined text-primary text-3xl">{icon}</span>
        <h3 className="font-headline font-bold text-2xl text-on-surface">{title}</h3>
      </div>

      <div className="relative pl-10 pr-6">
        {/* The Straight Vertical Line */}
        <motion.div
          id="qualification"
          initial={{ height: 0 }}
          animate={isInView ? { height: "calc(100% - 20px)" } : {}}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute left-[23px] top-4 w-px bg-primary/30"
        ></motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-12"
        >
          {items.map((item, index) => (
            <motion.div key={index} variants={itemVariants} className="relative pl-10 group">
              {/* The Dot - Always on the line */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.5 + index * 0.2, type: "spring" }}
                className="absolute left-[-21px] top-1.5 w-3 h-3 bg-primary rounded-full timeline-glow z-10 border-2 border-surface group-hover:scale-150 transition-transform"
              ></motion.div>

              <div className="flex flex-col gap-1">
                <h4 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors">{item.title}</h4>
                <p className="text-on-surface-variant font-medium">{item.role}</p>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant/50 font-label tracking-widest uppercase mt-2">
                  <span className="material-symbols-outlined text-sm">calendar_month</span>
                  <span>{item.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );

  return (
    <section id="qualification" ref={sectionRef} className="mt-40 px-8 max-w-6xl mx-auto overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-24 space-y-3"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-headline font-extrabold text-on-surface tracking-tight">Qualification</h2>
        <div className="flex items-center justify-center gap-4">
          <div className="h-px w-8 bg-primary/30"></div>
          <p className="text-primary font-headline tracking-[0.3em] uppercase text-sm font-bold">My personal journey</p>
          <div className="h-px w-8 bg-primary/30"></div>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 md:gap-20">
        <TimelineSection title="Education" icon="school" items={educationItems} />
        <TimelineSection title="Experience" icon="work" items={experienceItems} />
      </div>
    </section>
  );
}
