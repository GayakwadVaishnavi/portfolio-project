import React from "react";

const ContactInfo = ({ text, link }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="relative inline-block overflow-hidden
                 bg-white text-black text-xs sm:text-sm font-bold px-6 py-3 
                 rounded-md shadow-md group "
    >
      {/* Green overlay that grows upward */}
      <span
        className="absolute bottom-0 left-0 w-full h-0 bg-[#7127BA] 
                   group-hover:h-full transition-all duration-500 ease-in-out"
      ></span>

      {/* Button text (always above overlay) */}
      <span className="relative z-10 group-hover:text-white transition-colors duration-500">
        {text}
      </span>
    </a>
  );
};

export default ContactInfo;
