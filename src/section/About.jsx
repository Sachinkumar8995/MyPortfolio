import { motion } from "framer-motion";
import m2 from "../assets/m2.PNG";

export default function About() {

  const stats = [
    { label: "Education", value: "B.Tech IT (LPU)" },
    { label: "Speciality", value: "MERN Stack" },
    { label: "DSA", value: "350+ Solved" },
    { label: "Projects", value: "2+ Full Stack" },
  ];

  const glows = [
    "-top-10 -left-10 w-[360px] h-[360px] opacity-20 blur-[120px]",
    "bottom-0 right-10 w-[420px] h-[420px] opacity-20 blur-[140px]",
    "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] blur-[100px] opacity-10"
  ];

  return (
    <section
      id="about"
      className="min-h-screen w-full flex items-center justify-center relative bg-black text-white overflow-hidden"
    >

      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        {glows.map((c, i) => (
          <div
            key={i}
            className={`absolute rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse ${c}`}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 md:px-10 py-20">

        <motion.div
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          <div className="flex flex-col md:flex-row items-center gap-10">

            {/* Profile Image */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative w-[180px] h-[220px] md:w-[220px] md:h-[260px] rounded-2xl overflow-hidden shadow-xl border border-cyan-400/30"
            >
              <img
                src={m2}
                alt="Sachin Kumar"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Content */}
            <div className="flex-1 text-center md:text-left">

              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2]">
                Sachin Kumar
              </h2>

              <p className="mt-2 text-lg text-white/90 font-semibold">
                Full Stack Developer
              </p>

              <p className="mt-4 text-gray-300 leading-relaxed max-w-2xl">
                I build modern web applications using React, Node.js, and the MERN stack.
                I focus on clean architecture, database scaling, and responsive user experiences.
              </p>

              {/* Stats */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">

                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="rounded-xl border border-white/10 bg-white/5 p-4 text-center hover:bg-white/10 transition"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    viewport={{ once: true }}
                  >
                    <div className="text-sm text-[#1cd8d2] font-semibold">
                      {stat.label}
                    </div>

                    <div className="text-xl font-bold">
                      {stat.value}
                    </div>
                  </motion.div>
                ))}

              </div>

              {/* Buttons */}
              <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">

                <a
                  href="#projects"
                  className="px-6 py-3 bg-gradient-to-r from-[#1cd8d2] to-[#302b63] rounded-lg font-semibold shadow-lg hover:scale-105 transition"
                >
                  View Projects
                </a>

                <a
                  href="#contact"
                  className="px-6 py-3 bg-white/10 rounded-lg border border-white/10 hover:bg-white/20 transition"
                >
                  Get in Touch
                </a>

              </div>

            </div>
          </div>

        </motion.div>

        {/* About Text */}
        <motion.div
          className="mt-16 max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold mb-4">
            About Me
          </h3>

          <p className="text-gray-300 leading-relaxed text-lg">
            I'm an Information Technology undergraduate at Lovely Professional University.
            I'm a passionate full-stack developer focused on building scalable,
            user-friendly products. I enjoy solving complex algorithms,
            learning new technologies, and turning ideas into real-world applications.
          </p>

        </motion.div>

      </div>
    </section>
  );
}