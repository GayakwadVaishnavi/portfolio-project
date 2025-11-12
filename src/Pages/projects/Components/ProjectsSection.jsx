import React from "react";
import preExam from "./../../../../public/assets/projects/pre-Exam.png";
import Techeon from "./../../../../public/assets/projects/techeon.png";
import portfolio from "./../../../../public/assets/projects/portfolio-project.png";
import ViewButton from "./ViewButton";

const ProjectCard = ({
  id,
  image,
  name,
  description,
  link,
  technologies = [],
}) => {
  return (
    <div
      id={id}
      className={`flex flex-col-reverse md:flex-row items-center  md:gap-6 shadow-md rounded-lg overflow-hidden               `}
    >
      {/* Left Side — Text */}
      <div className="w-full md:w-1/2 sm:p-6 px-6 flex flex-col text-center md:text-left justify-center">
        <h3 className="text-xl sm:text-3xl text-white font-semibold mb-3">
          {name}
        </h3>
        <p className="font-[poppins] text-sm md:text-base text-[#D4D6D7] mb-4">
          {description}
        </p>

        {/* Technologies Tags */}

        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {technologies.map((tech, idx) => (
              <span
                key={idx}
                className="bg-white/10 backdrop-blur-md shadow-lg text-white text-sm px-2 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <ViewButton text="View" link={link} />
      </div>

      {/* Right Side — Image */}
      <div className="w-full md:w-1/2">
        <img
          src={image}
          alt={name}
          className="w-full h-78 object-cover rounded-lg"
        />
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const projects = [
    {
      image: portfolio,
      name: "Personal Portfolio Website",
      description:
        "A modern and responsive portfolio showcasing my skills, projects, and achievements with smooth UI interactions.",
      technologies: ["React", "Tailwind CSS"],
      link: "#",
    },
    {
      image: preExam,
      name: "Pre NEET | JEE",
      description:
        "Pre-Exams providing aspirants with realistic NEET & JEE mock tests, instant admit cards, and comprehensive performance insights for better preparation.",
      technologies: ["TypeScript", "React", "Tailwind CSS"],
      link: "https://preexams.ai/",
    },

    {
      image: Techeon,
      name: "Techeon IT",
      description:
        "As part of the Techeon IT team, I contributed to designing and developing the company’s website, focusing on clean UI, responsive design, and smooth scroll animations.",
      technologies: ["TypeScript", "React", "Tailwind CSS"],
      link: "https://techeonit.ai/",
    },
  ];

  return (
    <section className="max-w-6xl  md:py-5 mx-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:gap-10 lg:gap-20">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              {...project}
              reverse={index % 2 !== 0}
              id={`project-${index}`} // alternate image sides
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
