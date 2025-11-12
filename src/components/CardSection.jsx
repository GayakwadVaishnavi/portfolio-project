import React from "react";
import techeonLogo from "./../../public/assets/projects/logo.png";

const workExperienceData = [
  {
    title: "Intern to Software Developer — Techeon IT Services PVT LTD",
    date: "March 2025 - Present",
    logo: techeonLogo,
    description:
      "An IT firm providing end-to-end web development, application design, and digital transformation solutions.",
    projects: [
      {
        name: "",
        description:
          "Currently working on front-end development using React.js and TypeScript, focusing on building scalable, reusable components and improving overall application performance. Responsible for implementing responsive layouts, integrating APIs, and ensuring smooth UI/UX consistency across projects. Collaborating with designers and backend developers to deliver optimized and production-ready web solutions.",
      },
    ],
  },
];

const CardSection = ({ scrollToProject }) => {
  return (
    <div className="w-full md:max-w-6xl mx-auto px-6 md:px-10 lg:py-20">
      <h2 className="text-white text-2xl md:text-3xl font-semibold mb-2 md:mb-4">
        Work Experience
      </h2>
      <p className="text-sm md:text-base text-[#D4D6D7] text-left mx-auto mb-4 md:mb-8">
        Focused on performance-driven, pixel-perfect front-end development.
      </p>

      <div className="grid grid-cols-1 gap-6">
        {workExperienceData.map((card, index) => (
          <div
            key={index}
            className="rounded-xl p-4 md:p-6 shadow-lg bg-gradient-to-br from-[#2C1250] via-[#4F228D] to-[#693B93]"
            onClick={() => scrollToProject(index)}
          >
            <img
              src={card.logo}
              alt="Company Logo"
              className="w-24 h-14 object-contain"
            />

            {/* Card Title */}
            <h3 className="text-lg md:text-2xl font-[poppins] font-semibold mb-2 text-white">
              {card.title}
            </h3>
            <p className="text-[#C6B7E5] text-xs md:text-base mb-3">
              {card.date}
            </p>
            {/* Card Description */}
            <p className="text-sm md:text-base font-[poppins] text-[#D9D9D9] mb-4">
              {card.description}
            </p>

            {/* Projects */}
            <div className="mt-4 grid grid-cols-1  gap-4">
              {card.projects.map((project, idx) => (
                <div
                  key={idx}
                  className="relative bg-white/10 p-2 sm:p-4 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <h4 className="text-white text-base mb-2">{project.name}</h4>
                  <p className="text-[#D4D6D7] font-[poppins] text-xs sm:text-sm">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardSection;
