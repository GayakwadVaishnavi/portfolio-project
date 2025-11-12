import React from "react";
import { Link } from "react-router-dom";
// import { Typewriter } from "react-simple-typewriter";

// Components
// import Hbutton from "./Components/Hbutton";
// import ContactInfo from "./Components/ContactInfo";
// import SocialBar from "./Components/SocialBar.jsx";
import SideBar from "./Components/SideBar.jsx";
import HeroSection from "./Components/HeroSection.jsx";
import AboutMe from "../about/AboutMe.jsx";
import Projects from "../projects/Projects.jsx";
import ContactMe from "../contact/ContactMe.jsx";
import FloatingSocialButton from "./Components/FloatingSocialButton.jsx";
const Home = () => {
  return (
    <>
      {/* Sidebar always visible */}
      <SideBar />
      {/* Floating social button for mobile */}
      <FloatingSocialButton />
      {/* Hero Section */}
      <section
        id="home"
        className=" flex flex-col md:flex-row items-center justify-center h-auto lg:h-[37rem] bg-[#0f0a1f] backdrop-blur-sm text-white  gap-10"
      >
        <HeroSection />
      </section>

      {/* About Section */}
      <section id="about" className="bg-[#0f0a1f] py-5 ">
        <AboutMe />
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-[#0f0a1f] py-20  md:px-16">
        <Projects />
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-[#0f0a1f] py-20  lg:px-16">
        <ContactMe />
      </section>
    </>
  );
};

export default Home;
