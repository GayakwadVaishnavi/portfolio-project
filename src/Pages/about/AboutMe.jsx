import React, { useState } from "react";
import Certification_Cards from "../about/Components/Certification_Cards.jsx";
import StatsSlider from "../../components/StatsSlider.jsx";
import { Typewriter } from "react-simple-typewriter";
import SkillsPlanet from "../../components/SkillsPlanet.jsx";
import CardSection from "../../components/CardSection.jsx";

// import your certificate images
import metaCert from "../../../public/assets/certificates/meta.jpg";
import internshalaCert from "../../../public/assets/certificates/web_dev.jpg";

const AboutMe = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <div className="min-h-full bg-[#0f0a1f] w-full text-white relative">
      {/* ==== INTRO SECTION ==== */}
      <section className="flex justify-center md:py-15">
        <div className="flex flex-col items-start text-left w-full max-w-6xl mx-auto px-6 md:px-10">
          <h1 className="text-xl sm:text-3xl md:text-4xl font-bold">
            <Typewriter
              words={["I'm a Software Developer"]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </h1>
          <p className=" text-sm sm:text-base md:text-lg  text-[#D4D6D7]">
            Currently, I'm a Software Developer at{" "}
            {/* <span className="inline-flex items-center font-semibold cursor-pointer hover:underline">
              Techeon
            </span> */}
            <a
              href="https://techeonit.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center font-semibold cursor-pointer underline "
            >
              Techeon
            </a>
            ,
          </p>
          <p className="mt-10 max-w-2xl text-xs sm:text-sm md:text-base poppins text-[#D4D6D7]">
            As a dedicated{" "}
            <span className="font-semibold">Software Developer</span>, I build
            user-focused, efficient, and visually refined digital solutions that
            align with business goals.
          </p>
        </div>
      </section>

      {/* ==== Slider Section ==== */}
      <div className="py-10">
        <StatsSlider />
      </div>

      <div className="lg:py-10">
        <CardSection />
      </div>

      {/* ==== Skills ==== */}
      <div>
        <SkillsPlanet />
      </div>

      {/* ==== Certifications ==== */}
      <div className="w-full px-4 md:px-10 sm:py-6 text-center sm:text-left md:pt-20 bg-[#0f0a1f] mx-auto  max-w-6xl">
        <h2 className="text-white text-2xl md:text-3xl font-semibold mb-4">
          Certifications
        </h2>
        <p className="text-sm md:text-base text-[#D4D6D7] text-center sm:text-left mx-auto">
          Industry-recognized certifications demonstrating technical proficiency
          and commitment to excellence.
        </p>

        <div
          className="flex flex-row items-center justify-start gap-6 md:gap-[1rem]
             overflow-x-auto md:overflow-visible px-4 md:px-0 snap-x snap-mandatory"
        >
          <div className="snap-center shrink-0 w-full sm:w-full md:w-auto">
            <Certification_Cards
              heading="META Certified"
              subheading="Introduction to Front-End"
              onClick={() => setSelectedCert(metaCert)}
            />
          </div>
          <div className="snap-center shrink-0 w-full sm:w-full md:w-auto">
            <Certification_Cards
              heading="Internshala (NSDC)"
              subheading="Web Development"
              onClick={() => setSelectedCert(internshalaCert)}
            />
          </div>
        </div>
      </div>

      {/* ==== POPUP MODAL ==== */}
      {selectedCert && (
        <div
          className="fixed inset-0  bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative bg-[#1a1033]  shadow-xl max-w-2xl w-[90%] p-6 flex justify-center items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="absolute top-1 right-2 text-white text-base font-bold hover:text-gray-400"
              onClick={() => setSelectedCert(null)}
            >
              ✕
            </button>

            {/* Certificate Image */}
            <img
              src={selectedCert}
              alt="Certificate"
              className="w-full h-auto object-contain "
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AboutMe;
