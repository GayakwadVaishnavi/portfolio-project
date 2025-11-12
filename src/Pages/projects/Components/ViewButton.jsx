import React from "react";

const ViewButton = ({ text, link }) => {
  // If no link is passed, fallback to "#" (doesn't navigate anywhere)
  const hrefValue = link || "#";

  return (
    <a
      href={hrefValue}
      target={link ? "_blank" : "_self"} // Open in new tab only if actual link exists
      rel="noopener noreferrer"
      className="relative inline-block overflow-hidden
                 bg-[#7127BA] w-full sm:w-1/3  text-white text-xs sm:text-sm text-center font-bold px-6 py-3 
                 rounded-lg shadow-md group cursor-pointer"
    >
      {/* Purple overlay that grows upward */}
      <span
        className="absolute bottom-0 left-0 w-full h-0 bg-white 
                   group-hover:h-full transition-all duration-500 ease-in-out"
      ></span>

      {/* Button text (always above overlay) */}
      <span className="relative z-10 group-hover:text-black transition-colors duration-500">
        {text}
      </span>
    </a>
  );
};

export default ViewButton;
