"use client";

import React, { useState, useEffect } from "react";
import { motion, useInView, animate } from "framer-motion";
import { useRef } from "react";

function Counter({ value, suffix }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, parseInt(value), {
        duration: 2,
        onUpdate: (v) => setDisplayValue(Math.floor(v)),
        ease: "easeOut",
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-4xl font-headline font-extrabold text-[#69daff]/70 text-glow-sm">
      {displayValue}{suffix}
    </span>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.section
      id="about"
      ref={sectionRef}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="mt-32 py-16 px-6 md:px-12 bg-surface-container-low rounded-[2.5rem] relative overflow-hidden"
    >
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[100px] rounded-full -mr-48 -mt-48"
      ></motion.div>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 relative z-10">
        <div className="flex flex-col gap-12 relative">
          {/* Vertical Line - Using Primary Color */}
          <motion.div
            initial={{ height: 0 }}
            animate={isInView ? { height: "calc(100% - 64px)" } : {}}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
            className="absolute left-[23px] top-8 w-0.5 bg-primary/40"
          ></motion.div>

          {[
            { icon: 'code', title: 'Website Development' },
            { icon: 'palette', title: 'Website Design' },
            { icon: 'security', title: 'Penetration Testing' }
          ].map((item, index) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              className="relative flex items-center gap-8 group pl-15"
            >
              {/* DOT */}
              <div className="absolute left-[23px] -translate-x-1/2 flex items-center justify-center z-10">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.8 + index * 0.2, type: "spring" }}
                  className="w-3 h-3 bg-primary rounded-full border-2 border-surface shadow-[0_0_12px_var(--color-primary)] group-hover:scale-150 transition-transform duration-300"
                ></motion.div>
              </div>

              {/* CONTENT */}
              <div className="flex items-center gap-6">
                {/* ICON BOX - Changes to Primary Color on Hover */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 flex items-center justify-center border border-outline-variant/30 rounded-xl bg-surface transition-all duration-300 group-hover:border-primary"
                >
                  <span className="material-symbols-outlined text-3xl text-on-surface-variant group-hover:text-primary transition-colors duration-300">
                    {item.icon}
                  </span>
                </motion.div>

                {/* TEXT */}
                <span className="text-xl font-headline font-bold text-on-surface group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col gap-10">
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-headline font-extrabold text-on-surface tracking-tight"> 
              <span className="text-primary/70">About</span> me
            </h2>
            <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed max-w-2xl font-body">
              I am a passionate MERN Stack Developer focused on building modern, responsive, and user-friendly web applications. I love learning new technologies and continuously improving my skills while working on real-world projects.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 pt-6 border-t border-outline-variant/10"
          >
            {[
              { value: '3', label: 'Completed\nProjects', suffix: '+' },
              { value: '100', label: 'Learning\nDedication', suffix: '%' },
              { value: '7', label: 'Month Learning\nexperience', suffix: '+' }
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <div className="flex items-baseline gap-1">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <span className="text-sm font-label text-on-surface-variant leading-tight whitespace-pre-line">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
