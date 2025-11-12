import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Icon } from "@iconify/react";

const Certification_Cards = ({ heading, subheading, onClick }) => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div
      className="mt-8 w-full sm:w-full p-3 rounded-full overflow-hidden
       bg-gradient-to-br from-[#2C1250] via-[#4F228D] to-[#693B93] border-r-2 border-b-2 border-white
      shadow-[0_4px_20px_rgba(255,255,255,0.2)]
      transform transition-all duration-300
      hover:-translate-y-2 hover:scale-[1.03]
      hover:shadow-[0_10px_40px_rgba(255,255,255,0.3),0_4px_20px_rgba(255,255,255,0.2)]
      cursor-pointer"
      data-aos="zoom-in-up"
      onClick={onClick}
    >
      <div className="flex flex-col items-center justify-evenly p-4 text-center">
        <span className="text-white text-lg md:text-xl mb-3">
          <Icon icon="bx:badge-check" width="20" height="20" />
        </span>
        <h2 className="text-xl font-bold text-white mb-2">{heading}</h2>
        <p className="text-sm text-[#D4D6D7]">{subheading}</p>
      </div>
    </div>
  );
};

export default Certification_Cards;
