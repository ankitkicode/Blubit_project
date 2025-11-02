import React from "react";
import robotVideo from "../assets/565.mp4"; 


const CircleText = ({ text }) => {
  const radius = 50;

  return (
    <div className="relative w-28 h-28 flex items-center justify-center">
      {/* Glowing center dot */}
      <div className="absolute w-2 h-2 bg-gradient-to-r from-pink-500 to-yellow-400 rounded-full shadow-[0_0_12px_#EEAB40]" />

      <svg
        className="w-full h-full animate-[spin_12s_linear_infinite]"
        viewBox="0 0 140 140"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Circle path — centered at 70,70 */}
          <path
            id="circlePath"
            d={`M 70,70 m -${radius},0 a ${radius},${radius} 0 1,1 ${
              radius * 2
            },0 a ${radius},${radius} 0 1,1 -${radius * 2},0`}
          />

          {/* Gradient for text color */}
          <linearGradient id="textGradient" gradientTransform="rotate(45)">
            <stop offset="0%" stopColor="#EEAB40" />
            <stop offset="50%" stopColor="#FF0099" />
            <stop offset="100%" stopColor="#FFD700" />
          </linearGradient>
        </defs>

        {/* FULL circular text */}
        <text fontSize="9" fontWeight="700" letterSpacing="3" fill="url(#textGradient)">
          <textPath
            href="#circlePath"
            startOffset="0%"
            method="align"
            spacing="auto"
          >
            {text.repeat(2)} {/* repeating ensures seamless loop */}
          </textPath>
        </text>
      </svg>
    </div>
  );
};



const RobotSection = () => {
  return (
    <section className="flex w-full min-h-screen flex-col items-center justify-center bg-black px-6 py-20 text-white md:px-12">
      
      <div className="mb-12 text-center">
        <h1 className="text-7xl font-extrabold leading-none tracking-tight md:text-[10rem]">
          DO YOU
        </h1>
        <div className="mt-2 flex flex-col items-center justify-center gap-4 sm:flex-row sm:items-end">
          <h1 className="text-7xl font-extrabold leading-none md:text-[10rem]">
            HAVE
          </h1>
          <div className="text-left md:-mt-16">
            <p className="text-3xl font-extrabold leading-tight text-yellow-400 md:text-4xl md:-mt-36">
              A TRADING
              <br />
              ROBOT?
            </p>
          </div>
        </div>
      </div>

      {/* Content Cards */}
      <div className="flex w-full max-w-4xl flex-col gap-8 md:flex-row md:items-stretch md:justify-center">
        
        {/* Left Card (Video ko Image Placeholder se replace kiya) */}
        <div className="flex h-96 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#121212] md:h-[460px] md:w-1/2">
      <video
            src={robotVideo}
            autoPlay
            loop
            muted
            playsInline
            className="object-cover h-full"
          />
        </div>

        {/* Right Card (Text Colors ko match kiya) */}
        <div className="flex h-96 w-full flex-col justify-between rounded-2xl bg-[#121212] p-10 md:h-[460px] md:w-1/2">
          <div className="flex-1 flex-col justify-center space-y-2 text-left leading-none">
            <h2 className="text-5xl font-extrabold md:text-6xl">
              <span className="text-yellow-400">FIND</span>
              <span className="block text-white">YOUR</span>
              <span className="block text-pink-500">PERFECT</span>
              <span className="block text-yellow-400">AI ROBOT</span>
              {/* "TODAY" ko greenish-yellow (lime) kiya */}
              <span className="block text-lime-400">TODAY</span>
            </h2>
          </div>

          <div className="mt-4 flex justify-center">
            {/* Spinning text ko image ke hisaab se update kiya */}
            <CircleText text="START • NOW • GET • START • NOW • GET • START • NOW • GET • START • NOW • GET • " />
          </div>
        </div>
      </div>
    </section>
  );
};

export default RobotSection;
