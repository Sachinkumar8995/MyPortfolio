import React from 'react'
import { motion } from 'framer-motion'
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa6'

const experienceData = [
  {
    id: 1,
    type: "education",
    role: "Bachelor of Technology in Information Technology",
    company: "Lovely Professional University (CGPA: 7.59)",
    duration: "Aug 2023 - Present",
    desc: [
      "Specializing in Software Development, Database Management Systems, Operating Systems, Computer Networks, and Object-Oriented Programming.",
      "Solved 200+ DSA problems on NeoCollab and 150+ problems on LeetCode.",
      "Developing projects using React.js, Node.js, Express, MongoDB, and SQL databases."
    ],
    icon: FaGraduationCap
  },
  {
    id: 2,
    type: "work",
    role: "Technology Job Simulation - Deloitte Australia",
    company: "Deloitte (Virtual Program)",
    duration: "Aug 2025",
    desc: [
      "Completed practical tasks simulating system architecture consulting and cloud integration strategies.",
      "Practiced analyzing system scaling requirements, system flowcharts, and technical reporting workflows."
    ],
    icon: FaBriefcase
  },
  {
    id: 3,
    type: "work",
    role: "MERN Full Stack Developer Programme",
    company: "Gokboru Tech Pvt. Ltd.",
    duration: "Jun 2025 - Jul 2025",
    desc: [
      "Successfully completed a 6-week intensive software engineering program.",
      "Built enterprise-grade web applications utilizing MongoDB, Express.js, React.js, and Node.js.",
      "Mastered agile application development, debugging techniques, and version control using Git."
    ],
    icon: FaBriefcase
  },
  {
    id: 4,
    type: "work",
    role: "Event Coordinator",
    company: "Optimus",
    duration: "Dec 2024 - Feb 2025",
    desc: [
      "Managed project events, coordination timelines, resources, and team communication activities.",
      "Strengthened soft skills in team organization, task prioritization, and structured problem-solving."
    ],
    icon: FaBriefcase
  },
  {
    id: 5,
    type: "education",
    role: "Intermediate (PCM)",
    company: "S.N.S College (Percentage: 78%)",
    duration: "Apr 2022 - Mar 2023",
    desc: [
      "Completed higher secondary school focusing on Physics, Chemistry, and Mathematics."
    ],
    icon: FaGraduationCap
  }
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="min-h-screen w-full relative bg-black text-white py-24 overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/4 -right-10 w-[420px] h-[420px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-10 blur-[130px] animate-pulse" />
        <div className="absolute top-1/4 -left-10 w-[350px] h-[350px] rounded-full bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] opacity-10 blur-[120px] animate-pulse" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63]"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            My Journey
          </motion.h2>
          <motion.p
            className="mt-4 text-gray-400 text-lg max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A timeline of my professional experience, growth, and educational background.
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l border-white/10 pl-6 md:pl-10 space-y-12 ml-4">
          {experienceData.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="relative">
                {/* Timeline node icon */}
                <motion.span
                  className="absolute -left-[43px] md:-left-[59px] top-1.5 flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-black border-2 border-[#1cd8d2] text-[#1cd8d2] shadow-lg shadow-cyan-400/20 z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: index * 0.1 }}
                >
                  <Icon className="text-xs md:text-sm" />
                </motion.span>

                {/* Timeline card */}
                <motion.div
                  className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 shadow-xl hover:border-cyan-400/30 transition-all duration-300"
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold">{item.role}</h3>
                      <span className="text-sm font-semibold text-[#00bf8f]">
                        {item.company}
                      </span>
                    </div>
                    <span className="text-xs md:text-sm font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 self-start md:self-auto">
                      {item.duration}
                    </span>
                  </div>

                  <ul className="list-disc list-outside ml-4 space-y-2 text-gray-300 text-sm md:text-base leading-relaxed">
                    {item.desc.map((bullet, idx) => (
                      <li key={idx} className="pl-1">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  )
}

export default Experience
