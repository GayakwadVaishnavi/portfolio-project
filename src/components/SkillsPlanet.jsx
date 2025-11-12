import React from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";
import { SiTailwindcss, SiTypescript, SiMongodb } from "react-icons/si";

const skills = [
  { icon: <FaHtml5 className="text-[#E44D26]" />, name: "HTML" }, // HTML orange
  { icon: <FaCss3Alt className="text-[#264DE4]" />, name: "CSS" }, // CSS blue
  { icon: <SiTailwindcss className="text-[#38BDF8]" />, name: "Tailwind" }, // Tailwind blue
  { icon: <FaReact className="text-[#61DAFB]" />, name: "React" }, // React cyan
  { icon: <SiTypescript className="text-[#3178C6]" />, name: "TypeScript" }, // TS blue
  { icon: <FaGitAlt className="text-[#F1502F]" />, name: "Git" },
];

const SkillsSection = () => {
  return (
    <section className="relative py-20 px-6 md:px-10 mx-auto max-w-6xl  overflow-hidden text-white">
      <div className="relative z-10 flex flex-col items-center sm:items-start text-center sm:text-left">
        <h2 className=" text-2xl md:text-3xl font-bold mb-5 tracking-wide">
          Skills & Tools
        </h2>
        <p className="text-sm sm:text-base text-[#D4D6D7] mb-12">
          A collection of technologies and tools I use to design, develop, and
          deliver high-performing web applications.
        </p>

        {/* Skills Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-8 md:gap-12">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center space-y-3 group"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              whileHover={{ scale: 1.1, y: -5 }}
            >
              <motion.div
                className="text-3xl md:text-4xl p-4 rounded-2xl bg-white/10 backdrop-blur-md shadow-lg group-hover:shadow-indigo-500/30 transition-all duration-300"
                animate={{
                  y: [0, -20, 10, -15, 5, 0], // bigger floating range
                  rotate: [0, 3, -3, 2, -2, 0], // optional: small rotation for more dynamic effect
                }}
                transition={{
                  duration: 6, // slower float
                  repeat: Infinity,
                  repeatType: "loop",
                  delay: index * 0.2, // stagger per skill
                  ease: "easeInOut",
                }}
              >
                {skill.icon}
              </motion.div>
              <span className="text-sm sm:text-base text-[#D4D6D7] font-medium">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
