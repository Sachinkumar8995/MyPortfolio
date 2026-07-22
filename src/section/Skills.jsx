import React from 'react'
import { motion } from 'framer-motion'
import { 
  FaHtml5, FaJs, FaReact, FaNodeJs, FaGitAlt, FaDocker, FaServer, 
  FaJava, FaPython, FaCode, FaCube, FaNetworkWired
} from 'react-icons/fa6'
import { 
  SiTailwindcss, SiMongodb, SiPostgresql, SiExpress, SiPostman, 
  SiAmazonwebservices, SiKubernetes, SiCplusplus
} from 'react-icons/si'

const skillCategories = [
  {
    title: "Programming Languages & Core",
    skills: [
      { name: "Java", level: 85, icon: FaJava, color: "text-red-500" },
      { name: "JavaScript", level: 90, icon: FaJs, color: "text-yellow-400" },
      { name: "Python", level: 80, icon: FaPython, color: "text-blue-400" },
      { name: "C++", level: 75, icon: SiCplusplus, color: "text-sky-600" },
      { name: "DSA", level: 85, icon: FaCode, color: "text-purple-400" },
      { name: "DBMS / OOP", level: 80, icon: FaCube, color: "text-pink-400" }
    ]
  },
  {
    title: "MERN Stack Development",
    skills: [
      { name: "React.js", level: 95, icon: FaReact, color: "text-cyan-400" },
      { name: "HTML5 & CSS3", level: 90, icon: FaHtml5, color: "text-orange-500" },
      { name: "Tailwind CSS", level: 90, icon: SiTailwindcss, color: "text-sky-400" },
      { name: "Node.js", level: 88, icon: FaNodeJs, color: "text-green-500" },
      { name: "Express.js", level: 90, icon: SiExpress, color: "text-gray-300" },
      { name: "MongoDB & Postgres", level: 85, icon: SiMongodb, color: "text-green-600" }
    ]
  },
  {
    title: "Tools & DevOps Platforms",
    skills: [
      { name: "Git & GitHub", level: 90, icon: FaGitAlt, color: "text-orange-600" },
      { name: "Docker", level: 75, icon: FaDocker, color: "text-blue-500" },
      { name: "Kubernetes", level: 65, icon: SiKubernetes, color: "text-blue-600" },
      { name: "AWS Cloud", level: 70, icon: SiAmazonwebservices, color: "text-orange-400" },
      { name: "Postman & REST APIs", level: 88, icon: SiPostman, color: "text-orange-500" },
      { name: "WebSocket & Figma", level: 75, icon: FaNetworkWired, color: "text-purple-500" }
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const cardVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 }
  }
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen w-full relative bg-black text-white py-24 overflow-hidden flex items-center"
    >
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-[400px] h-[400px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-15 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -left-20 w-[400px] h-[400px] rounded-full bg-gradient-to-r from-[#1cd8d2] via-[#302b63] to-[#00bf8f] opacity-15 blur-[120px] animate-pulse" />
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63]"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Skills & Technologies
          </motion.h2>
          <motion.p 
            className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            The languages, frameworks, databases, and workflow tools I specialize in to build clean, high-performance web systems.
          </motion.p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              variants={cardVariants}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 shadow-xl flex flex-col justify-between"
              whileHover={{ y: -5, borderColor: "rgba(28, 216, 210, 0.4)", transition: { duration: 0.2 } }}
            >
              <div>
                <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300 border-b border-white/10 pb-3">
                  {category.title}
                </h3>
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => {
                    const Icon = skill.icon;
                    return (
                      <div key={skillIndex} className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                          <div className="flex items-center gap-2">
                            <Icon className={`text-xl ${skill.color}`} />
                            <span className="font-semibold text-gray-200">{skill.name}</span>
                          </div>
                          <span className="text-gray-400 font-mono font-medium">{skill.level}%</span>
                        </div>
                        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-[#1cd8d2] to-[#00bf8f] rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: skillIndex * 0.05, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
