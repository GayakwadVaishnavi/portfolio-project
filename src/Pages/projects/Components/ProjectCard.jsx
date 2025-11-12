// import React from "react";

// const ProjectCard = ({
//   image,
//   title,
//   description,
//   techStack,
//   githubLink,
//   liveDemoLink,
// }) => {
//   return (
//     <div className="flex justify-center  items-center">
//       <div className="flex flex-col lg:flex-row justify-around gap-8 lg:gap-[8rem] bg-[#fefefe]  items-center  mb-10 p-[1rem] rounded-2xl ">
//         {/* Image */}
//         <div className="lg:mb-6 md:mb-0 md:mr-6">
//           <img
//             src={image}
//             alt={title}
//             className="w-full max-w-[420px] h-auto object-cover"
//           />
//         </div>

//         {/* Content */}
//         <div className="w-full max-w-md flex flex-col justify-center mx-auto text-center lg:text-left">
//           <h2 className="text-2xl font-bold text-[#0f172a] mb-2">{title}</h2>
//           <p className="text-[#64748b] mb-4">{description}</p>

//           <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-4">
//             {techStack.map((tech, index) => (
//               <span
//                 key={index}
//                 className="bg-[#f0f9ff] text-sm text-[#0d9488] px-3 py-1 rounded-full border border-[#e2e8f0]"
//               >
//                 {tech}
//               </span>
//             ))}
//           </div>

//           {/* Buttons */}
//           <div className="flex justify-center lg:justify-start gap-2 mt-4">
//             <a
//               href={githubLink}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="border border-[#0f172a] text-[#0f172a] text-xs sm:text-sm font-bold px-6 py-2 rounded-full
//         hover:bg-[#0f172a] hover:text-white
//                 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-sm"
//             >
//               GitHub
//             </a>

//             <a
//               href={liveDemoLink}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="border border-[#0d9488] text-[#0d9488] text-xs sm:text-sm font-bold px-6 py-2 rounded-full
//          hover:bg-[#0d9488] hover:text-white
//                 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-sm"
//             >
//               Live Demo
//             </a>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProjectCard;

import React from "react";
import project from "../../../../public/assets/projects/project.svg";
const PortfolioSection = () => {
  return (
    <section className=" py-16 px-6 md:px-20">
      {/* Featured Project 1 */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 mb-16">
        {/* Text Section */}
        <div className="md:w-1/3 text-white">
          <p className="text-sm text-[#A0AEC0] mb-2 uppercase">
            Featured Project
          </p>
          <h2 className="text-3xl font-bold mb-4">Example Project</h2>
          <p className="bg-[#1F1F3D] p-4 rounded-lg text-[#CBD5E0]">
            A web app for visualizing personalized Spotify data. View your top
            artists, top tracks, recently played tracks, and detailed audio
            information about each track. Create and save new playlists of
            recommended tracks based on your existing playlists and more.
          </p>
        </div>

        {/* Image Section */}
        <div className="md:w-1/3 bg-[#1F1F3D] p-6 rounded-lg shadow-lg flex justify-center">
          <img
            src={project}
            alt="Project Screenshot"
            className="w-full h-auto rounded-md"
          />
        </div>
      </div>

      {/* Featured Project 2 */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-10">
        {/* Text Section */}
        <div className="md:w-1/3 md:order-2 text-white">
          <p className="text-sm text-[#A0AEC0] mb-2 uppercase">
            Featured Project
          </p>
          <h2 className="text-3xl font-bold mb-4">Example Project</h2>
          <p className="bg-[#1F1F3D] p-4 rounded-lg text-[#CBD5E0]">
            Another project description goes here. You can add more details
            about your work, tools used, and features of the project.
          </p>
        </div>

        {/* Image Section */}
        <div className="md:w-1/3 md:order-1 bg-[#1F1F3D] p-6 rounded-lg shadow-lg flex justify-center">
          <img
            src={project}
            alt="Project Screenshot"
            className="w-full h-auto rounded-md"
          />
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
