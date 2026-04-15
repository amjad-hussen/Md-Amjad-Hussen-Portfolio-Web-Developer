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
      title: 'GameHub: The Ultimate Livestreaming Platform',
      description: 'This Twitch clone built with Next.js, Prisma, and TypeScript offers RTMP/WHIP streaming, real-time chat, and streamer dashboard.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBilrn9wGOtElJRUwMw68M1LVUF5eHcajHeRgytGmou4OLnDPza_NJs-FWD-pFD0UsGCI1vPIP8BeveZ27XM0uJqwjXs_WeWQ-kX-ppwqFNeyYeLE_GeglGqObIVLY9A6cmof-y2w4xwkSjDdngtrU1MFZPS0rX27tsHK3h6XJsFtJUEkIfouZFPq4tHxerwDsfPpRxfliwxSNXkCuC8o9uR8XkYPVSA_38VbFNg9JByPnSxv0dqX7KOITeBnSfrFwjdRRgg0lHVSQ',
      tags: ['TypeScript', 'Next.js', 'Prisma', 'PostgreSQL']
    },
    {
      title: 'Google Docs 2.0: Real-Time Collaboration',
      description: 'A full-stack app built with Next.js 15 and Shadcn UI, offering real-time editing, collaboration, and mentions.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDDos2uanXT8ap7Z7sIqLarpvGuhv8M_boOyuqNGJyFZXXc4UNaKklgtAiumo2DSE6b0NqsvQnEDEGkF1rBzqINfW7HSHDxT7GKkG0harD-9en59HumSlURUm7Rim5xyzrrH2CmG3oSPaAJNN4Dv_Ct3jIbAYjIWCuM2NIDN2HXwiqBALRlN_Vbea3MuThuIQkK0y-rMQ9AQM2cp4YwkQyHrjZZRfKZv5fZIACo822c_xkyb2gDHPOz_pKr90Td8PnUD7Hcdzii7s',
      tags: ['React', 'Convex', 'Clerk', 'Tailwind']
    },
    {
      title: 'Google Drive Clone: File Sharing Hub',
      description: 'Modern file storage platform with secure uploads, role-based permissions, and seamless syncing across all devices.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_ryT9wyw0-oAtqxpCrzr5BTO_n8EuOuhkpFMmjJZldaZ23tB7MD5DI64rQw4R5yUG8WI71_HZFc9_ch6AVdtKIpRtpDGROETn9WETT2yzVi5TDnaesyw_VFFo-kBousLesktnMzsQTgwFYePaRjY9xo3DLLAFU8J6euwWSprL0nPMLbPLgxYVQq211rRG2vrad5Ys4UMlp1PVIM-e0Glcb3bihVICfvkFEP-dgh-9K1CLNzEZBOI7MzeiqT5MEuxWXNnAKCsKT6E',
      tags: ['Node.js', 'AWS S3', 'MongoDB', 'Docker']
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
        <h2 className="text-5xl md:text-6xl font-headline font-extrabold text-on-surface tracking-tight">Projects</h2>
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
      <div className="p-8 flex flex-col flex-grow gap-4">
        <h3 className="text-xl font-headline font-bold text-on-surface group-hover:text-primary transition-colors">{project.title}</h3>
        <p className="text-sm text-on-surface-variant leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-surface-container-high rounded-full text-[10px] font-bold text-primary border border-primary/20">{tag}</span>
          ))}
        </div>
        <div className="flex gap-4 pt-4 border-t border-outline-variant/10">
          <motion.a
            whileHover={{ x: 5 }}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-white transition-colors"
            href="#"
          >
            <span className="material-symbols-outlined text-sm">terminal</span> GitHub
          </motion.a>
          <motion.a
            whileHover={{ x: 5 }}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-primary-fixed transition-colors"
            href="#"
          >
            <span className="material-symbols-outlined text-sm">open_in_new</span> Live Demo
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
