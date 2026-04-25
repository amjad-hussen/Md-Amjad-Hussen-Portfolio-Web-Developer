"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Typewriter } from "react-simple-typewriter";


export default function Hero() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect on image container
      gsap.to(imageRef.current, {
        yPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0, rotate: -10 },
    visible: {
      scale: 1,
      opacity: 1,
      rotate: 0,
      transition: {
        duration: 1.5,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section ref={containerRef} className="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center">
      <div className="absolute inset-0 hero-smoke pointer-events-none"></div>
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute -top-[20%] -left-[10%] w-[500px] h-[500px] neon-glow-blob pointer-events-none"
      ></motion.div>

      <div className="max-w-7xl mx-auto px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-12 xl:col-span-5 relative flex justify-center xl:justify-start"
          >
            <div ref={imageRef} className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px] xl:w-[450px] xl:h-[450px]">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-[80px]"></div>
              <div className="absolute inset-0 border-2 border-white/20 rounded-full scale-105"></div>
              <div className="absolute inset-0 border-2 border-primary/40 rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] animate-pulse"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-surface p-2 shadow-[0_0_100px_rgba(105,218,255,0.15)]">
                <img
                  alt="Profile Image"
                  className="w-full h-full object-cover rounded-full"
                  src="/profile.jpg"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-12 xl:col-span-7 flex flex-col items-start gap-8"
          >
            <div className="space-y-4">
              <motion.span variants={itemVariants} className="font-headline text-primary font-bold tracking-widest uppercase text-sm block">Hello, I'm</motion.span>
              <motion.h1 variants={itemVariants} className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-on-surface tracking-tighter leading-tight md:leading-none">
                MD <span className="text-primary-dim">AMJAD</span> <br className="hidden sm:block" /> HUSSEN
              </motion.h1>
              <motion.h2 variants={itemVariants} className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold text-primary-dim">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">Frontend Developer</span>
              </motion.h2>


              <motion.p variants={itemVariants} className="text-on-surface-variant text-lg max-w-xl leading-relaxed">
                I build modern, responsive, and user-friendly web applications using the MERN stack, focusing on performance, scalability, and clean design to deliver seamless user experiences.
              </motion.p>
            </div>


            <motion.div variants={itemVariants} className="flex flex-wrap gap-6">
              <a href="https://drive.google.com/file/d/1Z0zo6NRCMYz1e-fKAZ9MM4fuYYoUMSUR/view?usp=sharing" target="_blank"> <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(105,218,255,0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-10 py-4 rounded-full font-headline font-bold text-sm uppercase tracking-widest shadow-[0_0_30px_rgba(105,218,255,0.2)] transition-all"
              >
               View Resume
              </motion.button> </a>

              <a href="#contact"> <motion.button
                whileHover={{ borderColor: "var(--color-primary)", color: "var(--color-primary)" }}
                whileTap={{ scale: 0.95 }}
                className="border border-outline-variant/30 text-on-surface px-10 py-4 rounded-full font-headline font-bold text-sm uppercase tracking-widest transition-all"
              >
                Contact Me
              </motion.button> </a>


            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
