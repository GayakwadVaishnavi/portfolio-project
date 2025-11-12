import React from "react";
import { Github, Linkedin, Instagram, Mail, Youtube } from "lucide-react";

const ContactMe = () => {
  return (
    <div className="flex flex-row gap-2 justify-start bg-[#0f0a1f] px-4 md:px-10 lg:px-40 md:py-8 lg:py-16 max-w-6xl">
      <div className="p-6 sm:p-8 md:p-0 w-full max-w-3xl">
        <h1 className="text-2xl sm:text-3xl md:text-4xl text-white mb-5 md:mb-10">
          Contact
        </h1>

        <p className="text-sm sm:text-base tracking-wide md:text-base mb-4 md:mb-8 text-[#D4D6D7]">
          I'm currently looking to join a cross-functional team that values
          improving people's lives through accessible design. Or have a project
          in mind? Let's connect.
        </p>

        <div className="space-y-2 text-left text-sm md:text-base sm:text-base text-white">
          <div className="flex items-start">
            <span>gayakwadvaishnavi2003@gmail.com</span>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex justify-start gap-4 mt-6 text-white">
          {/* Email */}
          <a
            href="mailto:gayakwadvaishnavi2003@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#7127BA] p-1 rounded-md hover:scale-110 transition-transform duration-300"
          >
            <Mail className="w-5 h-5 text-white" />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/GayakwadVaishnavi/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#7127BA] p-1 rounded-md hover:scale-110 transition-transform duration-300"
          >
            <Github className="w-5 h-5 text-white" />
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/vaishnavi-gayakwad"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#7127BA] p-1 rounded-md hover:scale-110 transition-transform duration-300"
          >
            <Linkedin className="w-5 h-5 text-white" />
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/_vaishu__213"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#7127BA] p-1 rounded-md hover:scale-110 transition-transform duration-300"
          >
            <Instagram className="w-5 h-5 text-white" />
          </a>

          {/* YouTube */}
          <a
            href="https://www.youtube.com/@BookWisdomChannel"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#7127BA] p-1 rounded-md hover:scale-110 transition-transform duration-300"
          >
            <Youtube className="w-5 h-5 text-white" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactMe;
