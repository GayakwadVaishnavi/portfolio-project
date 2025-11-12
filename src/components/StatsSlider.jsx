import React from "react";
import {
  FaFolderOpen,
  FaLaptopCode,
  FaJava,
  FaReact,
  FaAward,
} from "react-icons/fa";

const sliderItems = [
  { text: "5+ Projects Completed", icon: FaFolderOpen },
  { text: "1+ Year Frontend Experience", icon: FaLaptopCode },
  { text: "Learning Backend with Java", icon: FaJava },
  { text: "React + Tailwind Enthusiast", icon: FaReact },
  { text: "Meta Certified Frontend Developer", icon: FaAward },
];

const StatsSlider = () => {
  const renderItem = (item, key) => {
    const Icon = item.icon;
    return (
      <div
        key={key}
        className="min-w-[240px] flex items-center gap-4 px-4 py-3 rounded-lg"
        aria-hidden={key.toString().startsWith("dup-")}
      >
        <div className="flex-shrink-0">
          <Icon className="w-8 h-8 md:w-12 md:h-12 lg:w-14 lg:h-14 text-[#7127BA]" />
        </div>

        {/* Example: stroked text with fill (works in WebKit + modern browsers) */}
        <div>
          <div className="md:text-3xl  lg:text-4xl font-semibold  text-white stroked">
            {item.text}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full overflow-hidden py-6">
      {/* track contains 2 identical sets; animation moves the whole track -50% */}
      <div className="inline-flex animate-slide">
        {/* first set */}
        <div className="flex items-center gap-6">
          {sliderItems.map((it, i) => renderItem(it, i))}
        </div>

        {/* duplicated set (must be identical markup & styles) */}
        <div className="flex items-center gap-6" aria-hidden="true">
          {sliderItems.map((it, i) => renderItem(it, `dup-${i}`))}
        </div>
      </div>

      <style>
        {`
          /* slide animation moves left by half the track width (one copy) */
          @keyframes slide {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-slide {
            display: inline-flex;
            animation: slide 20s linear infinite;
            gap: 2rem;
            align-items: center;
          }
          /* pause animation on hover for usability */
          .animate-slide:hover {
            animation-play-state: paused;
          }

          /* stroked text utility: outline + filled color
             -webkit-text-stroke is broadly supported in modern browsers
             If you want outline-only, set color: transparent */
          .stroked {
            -webkit-text-stroke: 0.6px white; /* purple stroke */
            color: transparent; /* fill color */
            font-weight:normal;
            white-space: nowrap;
          }

          /* Small responsive tweak: reduce min width on small screens */
          @media (max-width: 640px) {
            .min-w-[240px] { min-width: 180px; }
          }
        `}
      </style>
    </div>
  );
};

export default StatsSlider;
