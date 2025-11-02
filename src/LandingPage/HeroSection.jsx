import React from "react";
import { ArrowRight, Check } from 'lucide-react'; // Icons import karein
import become from "../assets/become.png"; // Aapki original image file
import bgVideo from "../assets/background.mp4"; // Aapki original video file

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative flex items-center justify-center  h-screen w-screen  overflow-hidden  "
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute left-0 top-0 -z-10 h-full w-full object-cover"
      >
        <source src={bgVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="absolute inset-0 -z-10 bg-black/50"></div>

      {/* HERO CONTENT */}
<div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
  <div className="max-w-6xl mx-auto text-white">
    <div className="space-y-6 md:space-y-8 lg:space-y-10">

      {/* HEADLINE */}
      <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight font-grotesk">
        Ai<span className="text-gray-400 font-grotesk">—</span>driven Platform
        <br />
        <span className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
          <img
            src={become}
            alt="Become Icon"
            className="h-6 sm:h-8 md:h-12 lg:h-14 w-auto object-contain"
          />
          <span className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl  font-manrope font-medium ">
            Become a, Super <span className="text-[#EEAB40] font-manrope font-bold "> Trader</span>
          </span>
        </span>
      </h1>

      {/* DESCRIPTION */}
      <p className="text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed max-w-2xl font-poppins">
        Unlock the secrets of the top 1% professional institutional traders with
        the Super Trader VIP Membership. Get unlimited access to powerful
        institutional trading ideas, in-depth trading education, and a world-class
        technology-enabled ecosystem.
      </p>

      {/* FEATURES LIST */}
      <ul className="space-y-3 text-sm sm:text-base md:text-lg font-poppins">
        {[
          "Trade Like Professional Traders",
          "Powerful Trade Ideas",
          "10+ Trading Strategies",
        ].map((text, index) => (
          <li key={index} className="flex items-center gap-3">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-yellow-400">
              <Check size={14} />
            </span>
            {text}
          </li>
        ))}
      </ul>

      {/* CTA BUTTON */}
      <div className="pt-4">
        <button className="group flex items-center gap-4 rounded-full border-2 border-white px-5 py-2 text-sm sm:text-base font-manrope text-white transition-all duration-300 hover:bg-white hover:text-black">
          <span>Get Login</span>
          <div className="flex h-7 w-7 items-center justify-center rounded-full border border-white transition-colors duration-300 group-hover:border-black">
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </div>
        </button>
      </div>
    </div>
  </div>
</div>

    </section>
  );
};

export default HeroSection;

