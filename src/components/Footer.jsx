import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0f0a1f] text-white py-4 md:py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col justify-between items-center gap-2 text-center md:text-left">
        {/* Left section */}
        <div>
          <p className=" text-xs">
            © {new Date().getFullYear()} All rights reserverd | Vaishnavi
            Gayakwad
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
