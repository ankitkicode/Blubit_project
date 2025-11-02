import React from "react";
import { Sparkles, BarChart3, TrendingUp } from "lucide-react";
import circleShape from "../assets/circle-shape.png";

const AITradersFeatures = () => {
  return (
    <section className="w-full bg-black text-white py-24 px-6 flex justify-center">
      <div className="w-full max-w-6xl">

        {/* Heading */}
        <div className="mb-14">
          <p className="text-sm text-gray-500 uppercase tracking-widest mb-3">
            / Features /
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-snug">
            Innovative features
            <br />
            of our{" "}
            <span className="text-[#EEAB40] drop-shadow-[0_0_15px_rgba(238,171,64,0.4)]">
              AI Traders
            </span>
          </h1>
        </div>

        {/* Feature Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-16">
          <div className="bg-gradient-to-b from-[#EEAB40]/20 to-transparent border border-[#EEAB40]/30 rounded-xl p-5 hover:bg-[#EEAB40]/10 transition-all duration-300">
            <Sparkles className="w-7 h-7 text-[#EEAB40] mb-3" />
            <h3 className="text-base font-semibold">Robotic Process Automation (RPA)</h3>
          </div>

          <div className="bg-[#1A1A1A] border border-gray-800 rounded-xl p-5 hover:border-[#EEAB40]/30 transition-all duration-300">
            <BarChart3 className="w-7 h-7 text-[#EEAB40] mb-3" />
            <h3 className="text-base font-semibold">Data Analysis and Visualization</h3>
          </div>

          <div className="bg-[#1A1A1A] border border-gray-800 rounded-xl p-5 hover:border-[#EEAB40]/30 transition-all duration-300">
            <TrendingUp className="w-7 h-7 text-[#EEAB40] mb-3" />
            <h3 className="text-base font-semibold">
              Insightful market research for strategic decisions
            </h3>
          </div>
        </div>

        {/* Feature Detail Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 mb-20">
          {/* Sphere */}
          <div className="flex justify-center">
            <div className="w-72 h-72  md:w-full md:h-full relative ">
              <img

                src={circleShape}
                alt="3D Sphere"
                className=" h-full w-full object-cover drop-shadow-[0_25px_50px_rgba(0,0,0,0.7)] animate-rotate-slow"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="bg-gradient-to-br from-[#0E0E0E] to-[#111] rounded-2xl p-8 border border-gray-800/40">
            <h2 className="text-3xl font-bold mb-3 leading-tight">
              Robotic Process Automation <span className="text-gray-400">(RPA)</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Artificial Intelligence refers to the development of computer systems that can
              perform tasks that would typically require human intelligence. It involves creating
              algorithms and models that enable machines to learn, reason, and make decisions.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              There are generally two types of AI: Narrow AI (weak AI), designed for specific
              tasks, and General AI (strong AI), which possesses human-level intelligence and
              handles a wide range of operations efficiently.
            </p>
            <button className="border border-gray-600 hover:border-[#EEAB40] text-gray-300 hover:text-[#EEAB40] rounded-full px-6 py-2 text-sm transition-all">
              Explore more →
            </button>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-center md:text-left">
          <div>
            <h3
              className="text-[90px] font-extrabold leading-none mb-3 inline-block"
              style={{
                WebkitTextStroke: "2px #FF4D4D",
                WebkitTextFillColor: "transparent",
                textShadow: "0 0 20px rgba(255,77,77,0.3)",
              }}
            >
              95%
            </h3>
            <h4 className="text-lg md:text-xl font-semibold mb-2">
              Customer Satisfaction
            </h4>
            <p className="text-gray-500 text-sm max-w-sm">
              Achieved a 95% customer satisfaction rate across all AI solutions.
            </p>
          </div>

          <div>
            <h3
              className="text-7xl md:text-[85px] font-extrabold leading-none mb-3 inline-block"
              style={{
                WebkitTextStroke: "2px #EEAB40",
                WebkitTextFillColor: "transparent",
                textShadow: "0 0 20px rgba(238,171,64,0.4)",
              }}
            >
              $100min
            </h3>
            <h4 className="text-lg md:text-xl font-semibold mb-2">
              Account Open
            </h4>
            <p className="text-gray-500 text-sm max-w-sm">
              Delivered over $10 million in client cost savings through AI optimization.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AITradersFeatures;
