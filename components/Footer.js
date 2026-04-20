"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiFacebook, FiInstagram, FiYoutube } from "react-icons/fi";

export default function Footer() {
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, margin: "-50px" });

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.footer
      ref={footerRef}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="mt-20 py-20 border-t border-outline-variant/10 bg-surface-container-low relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 mb-16">

          <motion.div variants={itemVariants} className="space-y-6">

            {/* LOGO */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="relative w-12 h-12 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-2 border-dashed border-primary/30 rounded-xl"
                />
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 text-primary font-black text-xl group-hover:bg-primary group-hover:text-on-primary transition-all duration-500">
                  A
                </div>
              </div>

              <div className="flex flex-col">
                <span className="text-xl font-black tracking-widest text-on-surface group-hover:text-primary transition-colors">
                  AMJAD
                </span>
                <span className="text-[10px] font-bold tracking-[0.4em] text-primary/60 -mt-1">
                  HUSSEN
                </span>
              </div>
            </motion.div>

            {/* DESCRIPTION */}
            <p className="text-on-surface-variant max-w-xs leading-relaxed">
              Building modern and user-friendly web experiences with passion and precision. Always open to new opportunities and collaborations.
            </p>

          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <h4 className="text-lg font-headline font-bold text-on-surface tracking-tight">Quick Links</h4>
            <ul className="space-y-4 text-on-surface-variant text-sm">
              {[
                { name: "About", href: "#about" },
                { name: "Projects", href: "#projects" },
                { name: "Skills", href: "#skills" },
                { name: "Contact", href: "#contact" }
              ].map((link) => (
                <li key={link.name}>
                  <motion.a
                    whileHover={{ x: 5, color: "var(--color-primary)" }}
                    className="transition-colors cursor-pointer"
                    href={link.href}
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <h4 className="text-lg font-headline font-bold text-on-surface tracking-tight">Connect With Me</h4>
            <div className="flex gap-6">
              {[
                { icon: <FiFacebook />, link: "https://www.facebook.com/amjadhussencp" },
                { icon: <FiInstagram />, link: "https://www.instagram.com/md.amjad.hussen/" },
                { icon: <FiYoutube />, link: "https://www.youtube.com/@travel-with-amjad" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 10, backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)" }}
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container text-on-surface-variant transition-all hover:shadow-[0_0_15px_rgba(105,218,255,0.3)] text-xl"
                  href={social.link}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="pt-8 border-t border-outline-variant/10 relative flex flex-col items-center gap-6"
        >
          {/* TEXT CENTER */}
          <p className="text-[10px] md:text-xs text-center text-on-surface-variant/70 font-label tracking-widest uppercase leading-loose">
            ©{new Date().getFullYear()} MD AMJAD HUSSEN. All rights reserved. <br className="md:hidden" /> Built with Next.js & Tailwind CSS.
          </p>

          {/* BUTTON RIGHT */}
          <motion.button
            whileHover={{ y: -5, boxShadow: "0 0 20px rgba(105,218,255,0.4)" }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-on-primary transition-all"
          >
            <span className="material-symbols-outlined">arrow_upward</span>
          </motion.button>
        </motion.div>
      </div>
      <motion.div
        animate={{
          opacity: [0.03, 0.08, 0.03],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/20 blur-[100px] rounded-full pointer-events-none"
      ></motion.div>
    </motion.footer>
  );
}
