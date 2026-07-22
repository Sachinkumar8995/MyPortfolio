import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronLeft, FaChevronRight, FaStar, FaQuoteLeft } from 'react-icons/fa6'

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Senior Product Manager",
    company: "TechMinds Solutions",
    text: "Sachin's ability to seamlessly translate complex UI/UX designs into responsive, production-ready code is extraordinary. He is proactive, highly collaborative, and maintains exemplary code quality.",
    rating: 5
  },
  {
    id: 2,
    name: "Alex Mercer",
    role: "Co-Founder & CTO",
    company: "ByteCrafters Technologies",
    text: "Sachin exceeded our expectations by refactoring our SaaS analytics dashboard and cutting load times by 35%. His optimization skills and understanding of full-stack data flows are top-notch.",
    rating: 5
  },
  {
    id: 3,
    name: "Emma Watson",
    role: "Product Owner",
    company: "ShopVibe",
    text: "Sachin's attention to details, animations, and micro-interactions made a huge difference. He helped us deploy an elegant, headless storefront that our customers love using.",
    rating: 5
  }
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const nextSlide = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeInOut" }
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.5, ease: "easeInOut" }
    })
  };

  return (
    <section
      id="testimonials"
      className="w-full min-h-[80vh] relative bg-black text-white py-24 flex items-center overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 w-full">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63]"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            What People Say
          </motion.h2>
          <motion.p
            className="mt-4 text-gray-400 text-lg max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Feedback from team leads, clients, and collaborators.
          </motion.p>
        </div>

        {/* Carousel Area */}
        <div className="relative min-h-[320px] md:min-h-[250px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative flex flex-col justify-between"
            >
              <FaQuoteLeft className="text-4xl md:text-5xl text-[#00bf8f]/20 absolute top-6 left-6" />

              <div className="relative z-10">
                {/* Rating stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-sm md:text-base" />
                  ))}
                </div>

                <p className="text-gray-200 text-base md:text-lg italic leading-relaxed mb-6 font-medium">
                  "{testimonials[current].text}"
                </p>
              </div>

              <div className="border-t border-white/10 pt-6 flex items-center justify-between">
                <div>
                  <h4 className="text-lg md:text-xl font-bold text-white">
                    {testimonials[current].name}
                  </h4>
                  <p className="text-xs md:text-sm text-gray-400">
                    {testimonials[current].role} &bull; <span className="text-[#1cd8d2]">{testimonials[current].company}</span>
                  </p>
                </div>

                {/* Navigation Buttons inside card for compact styling */}
                <div className="flex gap-3">
                  <button
                    onClick={prevSlide}
                    className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-400/40 text-gray-300 hover:text-white transition-all shadow-lg active:scale-95"
                    aria-label="Previous testimonial"
                  >
                    <FaChevronLeft className="text-sm md:text-base" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-400/40 text-gray-300 hover:text-white transition-all shadow-lg active:scale-95"
                    aria-label="Next testimonial"
                  >
                    <FaChevronRight className="text-sm md:text-base" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > current ? 1 : -1);
                setCurrent(index);
              }}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                current === index ? "w-8 bg-[#1cd8d2]" : "w-2.5 bg-white/20"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
