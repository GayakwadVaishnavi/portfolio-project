import React, { useState } from "react";
import { X, Menu } from "lucide-react";
import { Icon } from "@iconify/react";
import logo from "../../public/assets/home/logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home", icon: "mdi:home-outline" },
    { label: "About", href: "#about", icon: "mdi:account-circle-outline" },
    {
      label: "Work Experience",
      href: "#projects",
      icon: "mdi:briefcase-outline",
    },
    { label: "Contact", href: "#contact", icon: "mdi:email-outline" },
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-[#0f0a1f] text-white sticky top-0 font-[poppins] px-6 md:px-10 lg:px-20 xl:px-30 py-3 md:py-5 lg:py-6 flex justify-between items-center z-[100]">
        {/* Logo */}
        <a href="#home">
          <img
            src={logo}
            alt="Logo"
            className="h-7 sm:h-8 md:h-9 lg:h-10 w-auto"
          />
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex space-x-4">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-base rounded-md flex items-center gap-2 transition-colors duration-300 hover:bg-white/10"
            >
              {/* 👇 Hide icon on large screens */}
              <Icon
                icon={item.icon}
                className="w-5 h-5 text-[#0d9488] lg:hidden"
              />
              {item.label}
            </a>
          ))}
        </div>

        {/* Hamburger Icon (Mobile/Tablet) */}
        <div className="lg:hidden">
          <button onClick={() => setIsMenuOpen(true)}>
            <Menu className="w-6 h-6 text-[#fefefe]" />
          </button>
        </div>
      </nav>

      {/* MOBILE SLIDE MENU */}
      <div
        className={`fixed top-0 right-0 h-auto w-[50%] sm:w-64 bg-[#0f0a1f] text-white shadow-2xl transform transition-transform duration-500 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        } z-[999] flex flex-col p-5 rounded-l-2xl `}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-5 right-5"
        >
          <X className="w-4 h-4 md:w-6 md:h-6 text-white" />
        </button>

        {/* Logo */}
        <div className="mt-8 md:mt-10 mb-6 md:mb-8">
          <img src={logo} alt="Logo" className="h-7 md:h-10 " />
        </div>

        {/* Nav Links */}
        <div className="flex flex-col gap-4 text-lg font-[poppins] text-xs md:text-base">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-3  py-2 rounded-md transition-all duration-300 hover:bg-[#0d9488] hover:text-white"
            >
              <Icon
                icon={item.icon}
                className="w-4 h-4 md:w-5 md:h-5 text-[#7127BA]"
              />
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* Background Overlay when menu is open */}
      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[998]"
        ></div>
      )}
    </>
  );
};

export default Navbar;
