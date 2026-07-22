import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub } from 'react-icons/fa6'
import { FaExternalLinkAlt } from 'react-icons/fa'

import AstraImg from '../assets/Astra.png'
import w1Img from '../assets/w1.PNG'
import w2Img from '../assets/w2.PNG'
import photo2Img from '../assets/photo2.PNG'

const categories = ["All", "Full-Stack", "Frontend"];

const projectsData = [
  {
    id: 1,
    title: "Online Event RSVP System",
    description: "A full-stack MERN application enabling users to discover events, manage RSVPs, and receive automated confirmations. Implemented RSVP tracking, notification workflows, and Cloudinary media optimization supporting 50+ concurrent users.",
    category: "Full-Stack",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Cloudinary", "REST API", "Auth"],
    image: w1Img,
    github: "https://github.com/sachinkumar8995",
    live: "https://github.com/sachinkumar8995"
  },
  {
    id: 2,
    title: "AI Resume Matcher & Optimizer",
    description: "MERN application that analyzes resumes against job descriptions to provide ATS-based scoring. Supports PDF/DOCX parsing, has an AI matching engine, and integrates a Discord bot with REST APIs for real-time recommendations.",
    category: "Full-Stack",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Discord Bot API", "REST API"],
    image: photo2Img,
    github: "https://github.com/sachinkumar8995",
    live: "https://github.com/sachinkumar8995"
  },
  {
    id: 3,
    title: "Astra Cloud Dashboard UI",
    description: "A premium frontend metrics dashboard interface. Built with customized interactive charts, latency logging, status indicators, and responsive theme support.",
    category: "Frontend",
    tech: ["React.js", "Tailwind CSS", "Recharts", "Framer Motion"],
    image: AstraImg,
    github: "https://github.com/sachinkumar8995",
    live: "https://github.com/sachinkumar8995"
  },
  {
    id: 4,
    title: "ShopVibe Headless Storefront",
    description: "A high-performance modern e-commerce storefront. Implements Redux Toolkit-based cart state, instant catalog searches, sliding drawers, and checkout simulation.",
    category: "Frontend",
    tech: ["React.js", "Redux Toolkit", "Tailwind CSS", "Framer Motion"],
    image: w2Img,
    github: "https://github.com/sachinkumar8995",
    live: "https://github.com/sachinkumar8995"
  }
];

const Project = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projectsData.filter(project => 
    activeCategory === "All" ? true : project.category === activeCategory
  );

  return (
    <section
      id="projects"
      className="min-h-screen w-full relative bg-black text-white py-24 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-10 blur-[130px] animate-pulse" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63]"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Featured Projects
          </motion.h2>
          <motion.p
            className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A curated selection of applications showing my ability to build elegant, full-featured web solutions from scratch.
          </motion.p>
        </div>

        {/* Categories Tabs */}
        <div className="flex justify-center items-center gap-4 mb-12 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 relative overflow-hidden ${
                activeCategory === category
                  ? "bg-gradient-to-r from-[#1cd8d2] to-[#00bf8f] text-black shadow-lg"
                  : "bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between hover:border-cyan-400/40 transition-colors duration-300"
              >
                <div className="relative group overflow-hidden aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white text-black rounded-full text-xl hover:scale-110 transition-transform shadow-lg"
                      aria-label="GitHub Repo"
                    >
                      <FaGithub />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-gradient-to-r from-[#1cd8d2] to-[#00bf8f] text-black rounded-full text-xl hover:scale-110 transition-transform shadow-lg"
                      aria-label="Live Demo"
                    >
                      <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-cyan-400/10 text-[#1cd8d2] border border-cyan-400/20">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-xs font-medium rounded bg-white/5 text-gray-300 border border-white/5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4 pt-4 border-t border-white/10">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center py-2.5 rounded-lg border border-white/20 hover:bg-white/5 transition font-semibold text-sm flex items-center justify-center gap-2"
                      >
                        <FaGithub /> Code
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center py-2.5 rounded-lg bg-gradient-to-r from-[#1cd8d2] to-[#00bf8f] text-black hover:opacity-90 transition font-bold text-sm flex items-center justify-center gap-2"
                      >
                        <FaExternalLinkAlt /> Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

export default Project
