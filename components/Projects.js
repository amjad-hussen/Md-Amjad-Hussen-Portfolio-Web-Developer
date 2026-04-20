"use client";

import React, { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const projects = [
    {
      title: 'GreenNest – Indoor Plant Care & Store',
      description: 'GreenNest is a modern and responsive indoor plant care and store web application where users can explore a variety of indoor plants, view detailed information, and book consultations with plant care experts.',
      image: '/project-img1.png',
      github: 'https://github.com/amjad-hussen/Green-Earth/tree/main',
      liveURL: 'https://greennestplantcare.netlify.app/',
      tags: ['React', 'Firebase Auth', 'Tailwind CSS', 'Framer Motion', 'Protected Routes', 'SPA']
    },
    {
      title: 'HomeHero – Local Household Service Finder',
      description: 'HomeHero is a responsive web app connecting users with trusted local service providers, enabling easy browsing, booking, and secure service management with full CRUD functionality.',
      image: '/project-img2.png',
      github: 'https://github.com/amjad-hussen/Home-Hero',
      liveURL: 'https://github.com/amjad-hussen/HomeHero-client',
      tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Firebase Auth', 'JWT', 'CRUD Operations']
    },
    {
      title: 'Digital Life Lessons – Personal Growth & Insight Sharing Platform',
      description: 'A full-stack platform for creating, sharing, and exploring life lessons with authentication, premium access, and interactive features.',
      image: '/project-img3.png',
      github: 'https://github.com/amjad-hussen/Digital-Life-Lesson-Client',
      liveURL: 'https://digital-life-lesson-1839e.web.app/',
      tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Firebase Auth', 'Stripe', 'JWT']
    }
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
  };

  return (
    <section id="projects" ref={sectionRef} className="mt-40 flex flex-col items-center px-8 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-20 space-y-3"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-headline font-extrabold text-on-surface tracking-tight">Projects</h2>
        <div className="flex items-center justify-center gap-4">
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 32 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-px bg-primary/30"
          ></motion.div>
          <p className="text-primary font-headline tracking-[0.3em] uppercase text-sm font-bold">Recent Projects</p>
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
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl"
      >
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </motion.div>
    </section>
  );
}

function ProjectCard({ project }) {
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(imageRef.current,
        { scale: 1.2 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -10 }}
      className="glass-card rounded-[1.5rem] overflow-hidden flex flex-col group transition-all duration-500 hover:border-primary/50"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          ref={imageRef}
          alt={project.title}
          className="w-full h-full object-cover"
          src={project.image}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60"></div>
        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      <div className="p-6 md:p-8 flex flex-col flex-grow gap-4">
        <h3 className="text-lg md:text-xl font-headline font-bold text-on-surface group-hover:text-primary transition-colors">{project.title}</h3>
        <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-surface-container-high rounded-full text-[10px] font-bold text-primary border border-primary/20">{tag}</span>
          ))}
        </div>
        <div className="flex gap-4 pt-4 border-t border-outline-variant/10">
          <motion.a
            whileHover={{ x: 5 }}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-white transition-colors"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="material-symbols-outlined text-sm">terminal</span> GitHub
          </motion.a>
          <motion.a
            whileHover={{ x: 5 }}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-primary-fixed transition-colors"
            href={project.liveURL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="material-symbols-outlined text-sm">open_in_new</span> Open Website
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
