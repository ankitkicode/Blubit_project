import React from "react";
import hand from "../assets/hand.png";
import trading from "../assets/trading.gif";
import edge from "../assets/edge.gif";
import pricing from "../assets/pricing.gif";
import execution from "../assets/execution.gif";
import robotVideo from "../assets/robot.mp4";

const ServicesSection = () => {
  const services = [
    {
      icon: trading,
      title: "Trading Solution",
      desc: "Trading solutions for active day traders and new entrants. Simplifying the world of crypto trading with innovative strategies.",
    },
    {
      icon: edge,
      title: "Cutting Edge Trading",
      desc: "Leverage advanced tools for the most efficient trading experience. Stay ahead of the curve with the latest in crypto market trends.",
    },
    {
      icon: pricing,
      title: "Competitive Pricing",
      desc: "Get the best value for your investment with our competitive pricing. Enjoy cost-effective solutions with premium service.",
    },
    {
      icon: execution,
      title: "Trading Execution",
      desc: "Fast and reliable trading execution with minimal latency. Trade with confidence knowing your orders are executed at the best prices.",
    },
  ];

  return (
    <section className="w-full bg-black text-white flex flex-col-reverse lg:flex-row items-stretch justify-between relative overflow-hidden">

      {/* 🔹 Left Video Section — no padding, full height */}
      <div className="w-full lg:w-[40%] h-[280px] lg:h-auto relative flex-shrink-0">
        <video
          src={robotVideo}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/25"></div>
      </div>

      {/* 🔹 Content Section */}
      <div className="w-full lg:w-[60%] z-10 py-12 md:py-16 lg:py-20 px-6 md:px-10 lg:px-12">
        <h2 className="font-grotesk text-4xl sm:text-5xl lg:text-[56px] font-bold leading-tight mb-10 text-center lg:text-left">
          Provide Awesome <br />
          Service With <span className="text-[#EEAB40]">Our Tools</span>
        </h2>

        <div className="space-y-5 relative">
          {/* Floating Hand */}
          <div className="hidden lg:block w-[18%] absolute -top-20 right-0">
            <img src={hand} alt="Hand" className="w-full object-contain" />
          </div>

          {/* Service list */}
          {services.map((service, index) => (
            <div
              key={index}
              className="flex items-start gap-4 pb-5 border-b border-white/15 last:border-none"
            >
              <img
                src={service.icon}
                alt={service.title}
                className="w-10 h-10 sm:w-11 sm:h-11 object-contain flex-shrink-0"
              />
              <div>
                <h3 className="text-lg sm:text-xl font-semibold mb-1 font-poppins">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-[15px] leading-relaxed font-manrope">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}

          {/* Background Text */}
          <h1 className="text-[25vw] md:text-[13vw] font-extrabold tracking-tight text-[#0A0A1F] select-none">
            BLUBIT
          </h1>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
