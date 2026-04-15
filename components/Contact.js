"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiMail, FiArrowRight, FiSend, } from "react-icons/fi";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const contactInfo = [
    { icon: <FiMail />, label: 'EMAIL', color: '#69DAFF', value: 'mdamjadhussen1@gmail.com', href: "https://mail.google.com/mail/?view=cm&fs=1&to=mdamjadhussen1@gmail.com&su=Hire%20Me&body=Hello%20Amjad,%20I%20want%20to%20work%20with%20you." },
    { icon: <FaLinkedinIn />, label: 'LINKEDIN', color: '#0077b5', value: 'In/mdamjadhussen', href: 'https://www.linkedin.com/in/mdamjadhussen/' },
    { icon: <FaGithub />, label: 'GITHUB', color: '#ffffff', value: 'amjad-hussen', href: 'https://github.com/amjad-hussen' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
  };

  return (
    <section id="contact" ref={sectionRef} className="mt-40 flex flex-col items-center px-8 relative overflow-hidden pb-40">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 space-y-3"
      >
        <h2 className="text-5xl md:text-6xl font-headline font-extrabold text-on-surface tracking-tight">Get in Touch</h2>
        <div className="flex items-center justify-center gap-4">
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 32 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-px bg-primary/30"
          ></motion.div>
          <p className="text-primary font-headline tracking-[0.3em] uppercase text-sm font-bold">Contact Me</p>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 32 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-px bg-primary/30"
          ></motion.div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-20 w-full max-w-6xl items-start">
        {/* Left Side: Talk to me */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col gap-8 w-full"
        >
          <motion.h3 variants={itemVariants} className="text-2xl font-headline font-bold text-on-surface text-center lg:text-left">Talk to me</motion.h3>
          <div className="grid gap-6">
            {contactInfo.map((info) => (
              <motion.div
                key={info.label}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="glass-card rounded-[2rem] p-8 flex flex-col items-center text-center gap-4 group transition-all duration-300 border border-outline-variant/10 hover:border-primary/50"
              >
                <div
                  style={{ backgroundColor: `${info.color}15`, color: info.color }}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-[0_0_20px_rgba(0,0,0,0.3)] group-hover:bg-primary group-hover:text-on-primary transition-all duration-300"
                >
                  {info.icon}
                </div>
                <div>
                  <h4 className="font-headline font-bold text-sm tracking-[0.2em] text-on-surface-variant uppercase mb-1">{info.label}</h4>
                  <p className="text-lg font-bold text-on-surface">{info.value}</p>
                </div>
                <motion.a
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest transition-all hover:text-white"
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Write me <FiArrowRight className="text-base" />
                </motion.a>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col gap-8 w-full"
        >
          <h3 className="text-2xl font-headline font-bold text-on-surface text-center lg:text-left">Write me your project</h3>
          <motion.form
            className="flex flex-col gap-8 p-10 glass-card rounded-[2.5rem] border border-outline-variant/10 h-full justify-between"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-8">
              {[
                { label: 'Name', type: 'text', placeholder: 'Insert your Name' },
                { label: 'Email', type: 'email', placeholder: 'Insert your email' }
              ].map((field) => (
                <div key={field.label} className="grid gap-4">
                  <label className="text-xs font-bold text-primary tracking-[0.2em] uppercase ml-1">
                    {field.label}
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    className="w-full bg-surface-container border border-outline-variant/20 rounded-2xl px-6 py-5 focus:border-primary focus:ring-4 focus:ring-primary/10 text-on-surface placeholder:text-on-surface-variant/30 transition-all outline-none"
                    placeholder={field.placeholder}
                    type={field.type}
                  />
                </div>
              ))}
              <div className="grid gap-4">
                <label className="text-xs font-bold text-primary tracking-[0.2em] uppercase ml-1">Project</label>
                <motion.textarea
                  whileFocus={{ scale: 1.01 }}
                  className="w-full bg-surface-container border border-outline-variant/20 rounded-2xl px-6 py-5 focus:border-primary focus:ring-4 focus:ring-primary/10 text-on-surface placeholder:text-on-surface-variant/30 transition-all resize-none outline-none"
                  placeholder="Write your project"
                  rows="5"
                ></motion.textarea>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(105,218,255,0.4)" }}
              whileTap={{ scale: 0.98 }}
              className="mt-4 bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-5 rounded-2xl font-headline font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(105,218,255,0.3)] transition-all"
              type="submit"
            >
              Send Message
              <FiSend className="text-xl" />
            </motion.button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
