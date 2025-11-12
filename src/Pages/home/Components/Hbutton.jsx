// import React from "react";

// const Hbutton = ({ text, link }) => {
//   return (
//     <a
//       href={link}
//       target="_blank"
//       rel="noopener noreferrer"
//       className="relative inline-block overflow-hidden
//                  bg-[#7127BA] text-white text-xs sm:text-sm font-bold px-6 py-3
//                  rounded-md group"
//     >
//       {/* White overlay that grows upward */}
//       <span
//         className="absolute bottom-0 left-0 w-full h-0 bg-white
//                    group-hover:h-full transition-all duration-500 ease-in-out"
//       ></span>

//       {/* Button text (stays on top) */}
//       <span className="relative z-10 group-hover:text-[#7127BA] transition-colors duration-500">
//         {text}
//       </span>
//     </a>
//   );
// };

// export default Hbutton;

import React, { useState } from "react";
import { Divide as LucideIcon } from "lucide-react";

const HButton = ({ text, icon: Icon, link }) => {
  const [isHovered, setIsHovered] = useState(false);

  const baseClasses =
    "relative overflow-hidden font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2  px-6 py-3 text-lg inline-block";
  const variantClasses =
    "bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600 focus:ring-blue-500 hover:shadow-2xl hover:-translate-y-2";

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  const content = (
    <>
      {/* Background hover overlay */}
      <span className="absolute inset-0 bg-[#7127BA] rounded-md"></span>

      {/* Button content */}
      <span className="relative flex items-center text-xs sm:text-sm font-bold gap-2 md:gap-3 justify-center">
        {Icon && (
          <Icon
            size={20}
            className={`transition-all duration-500 ${
              isHovered ? "animate-bounce" : ""
            }`}
          />
        )}
        {text}
      </span>

      {/* Glowing blur effect */}
      <div
        className={`absolute -inset-1 bg-gradient-to-r from-[#7127BA] to-[#9C4BDD] rounded-xl blur opacity-0 transition-opacity duration-500 ${
          isHovered ? "opacity-50" : ""
        }`}
      ></div>
    </>
  );

  const commonProps = {
    className: `${baseClasses} ${variantClasses} group`,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
  };

  if (link) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" {...commonProps}>
        {content}
      </a>
    );
  }

  return <button {...commonProps}>{content}</button>;
};

export default HButton;
