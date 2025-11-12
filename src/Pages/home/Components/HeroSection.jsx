import { useEffect } from "react";
import me from "../../../../public/assets/home/HeroImage.png";
import { Link } from "react-router-dom";
import Hbutton from "./Hbutton";
import ContactInfo from "./ContactInfo";
import { Download } from "lucide-react";
export default function HeroSection() {
  useEffect(() => {
    document.title = "Portfolio | Vaishnavi Gayakwad";
  }, []);
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-[#0f0a1f] min-h-[40rem] lg:min-h-screen mx-auto  text-white flex items-center justify-center px-4 z-10  lg:px-12 relative overflow-hidden">
      <main className="flex flex-col-reverse gap-5  md:gap-0 md:flex-row items-center justify-center w-full max-w-full">
        {/* left Text */}
        <div className="md:w-1/2 flex flex-col gap-5 lg:gap-10 text-center md:text-left relative">
          <p className="text-base text-[#D4D6D7]font-[poppins] mb-2">
            Hello! I am <br />
            <p className="text-[#7127BA]  text-lg">Vaishnavi Gayakwad</p>
          </p>
          <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-snug">
              A <span className="text-[#7127BA]">Developer</span> who{" "}
              <span className="text-[#7127BA]">codes ideas</span> into{" "}
              <span className="text-[#7127BA]">reality</span>.
            </h1>
            <p className="text-sm sm:text-base text-[#D4D6D7] mt-2 font-[poppins]">
              Because every great product starts with a line of code.
            </p>
          </div>
          <div className="flex flex-row items-center justify-center md:justify-start gap-2">
            <a
              href="/VaishnaviGayakwadResume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Hbutton text="Download CV" icon={Download} />
            </a>
            <button
              onClick={() => scrollToSection("contact")}
              className="cursor-pointer"
            >
              <ContactInfo text="Contact Info" />
            </button>
          </div>
        </div>

        {/* right image */}
        {/* <div className="flex justify-center md:w-1/2 relative">
        
          <div className="absolute w-50 h-50 md:w-72 md:h-72 bg-[#7127BA] rounded-full blur-3xl animate-pulse"></div>
          <img
            src={me}
            alt="3D Avatar"
            className="w-35  h-35 sm:w-40 sm:h-40 md:w-50 md:h-50 lg:w-72 xl:w-80 xl:h-80 lg:h-72 relative z-10 drop-shadow-lg rounded-full shadow-gray-400 border-3 border-gray-600 animate-float"
          />
        </div> */}

        {/* right image */}
        <div className="flex justify-center md:w-1/2 relative mt-6 md:mt-0">
          {/* Soft gradient blur background */}
          <div className="absolute w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72 bg-gradient-to-tr from-[#7127BA]/40 to-[#EAADEA]/30 rounded-3xl blur-3xl -z-0"></div>

          {/* Image container with hover + float animation */}
          <div
            className="relative z-10 p-2 rounded-xl sm:rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-lg 
    transition-transform duration-500 ease-out hover:scale-105 hover:shadow-2xl hover:shadow-[#7127BA]/30 animate-float-smooth"
          >
            {/* Profile Image */}
            <img
              src={me}
              alt="Profile"
              className="w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 object-cover rounded-xl sm:rounded-2xl"
            />

            {/* Decorative corner lines */}
            <div className="absolute -top-2 -left-2 sm:-top-3 sm:-left-3 w-6 h-6 sm:w-10 sm:h-10 border-t-4 border-l-4 border-[#7127BA] rounded-tl-xl sm:rounded-tl-2xl"></div>
            <div className="absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 w-6 h-6 sm:w-10 sm:h-10 border-b-4 border-r-4 border-[#EAADEA] rounded-br-xl sm:rounded-br-2xl"></div>
          </div>
        </div>
      </main>
    </div>
  );
}
