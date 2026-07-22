import React from 'react'
import { FaChevronUp, FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa6'
import Logo from '../assets/slogo.png'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="w-full relative bg-black border-t border-white/10 py-12 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Brand/Logo Info */}
        <div className="flex items-center gap-3">
          <img src={Logo} alt="Logo" className="w-8 h-8" />
          <div className="text-left">
            <span className="text-xl font-bold text-white block">Sachin Kumar</span>
            <span className="text-xs text-gray-400">Full Stack Developer</span>
          </div>
        </div>

        {/* Navigation Quick Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400 font-medium">
          {[
            { label: "Home", href: "#home" },
            { label: "About", href: "#about" },
            { label: "Skills", href: "#skills" },
            { label: "Projects", href: "#projects" },
            { label: "Experience", href: "#experience" },
            { label: "Testimonials", href: "#testimonials" },
            { label: "Contact", href: "#contact" }
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#1cd8d2] transition"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Copyright & Scroll Top */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <p className="text-xs text-gray-500 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Sachin Kumar. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-400/40 text-gray-400 hover:text-white transition active:scale-90 cursor-pointer shadow-lg"
            aria-label="Scroll to top"
          >
            <FaChevronUp className="text-sm" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
