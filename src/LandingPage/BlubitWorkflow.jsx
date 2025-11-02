import React from "react";
import Platform from "../assets/blubit-platform.png";
import { motion } from "framer-motion";

const steps = [
  {
    id: "01",
    color: "#E1007E",
    title: "Technical Indicators",
    points: [
      "Comprehend business requirements",
      "Pick the business logic to be infused",
      "Prepare the roadmap",
    ],
  },
  {
    id: "02",
    color: "#FF7F00",
    title: "Risk Settings",
    points: [
      "Create a document defining smart contract",
      "Data flow diagram creation",
      "Design technical architecture",
    ],
  },
  {
    id: "03",
    color: "#00B2FF",
    title: "Stop-Loss Orders",
    points: [
      "Implement proposed smart contract",
      "Client evaluation and feedback",
      "Complete the smart contract development",
    ],
  },
  {
    id: "04",
    color: "#9C27FF",
    title: "Take-Profit Orders",
    points: [
      "Testnet deployment",
      "Smart contract deployment on Mainnet",
      "Prioritize the backlog",
    ],
  },
];

const BlubitWorkflow = () => {
  return (
    <section className="relative bg-[#0B0B0B] py-20 px-6 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col gap-20">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
              A Closer Look at{" "}
              <span className="text-[#FFB700] drop-shadow-[0_0_20px_rgba(255,183,0,0.4)]">
                How Blubit Works
              </span>
            </h2>
            <p className="text-gray-400 text-base mt-4 max-w-2xl leading-relaxed">
              Discover how Blubit’s AI trading engine identifies, evaluates, and executes 
              trades with precise risk management and adaptive automation — all while 
              keeping your capital protected.
            </p>
          </div>
          <button className="bg-gradient-to-r from-[#FFB700] to-[#FF8C00] text-black font-semibold px-8 py-3 text-sm rounded-full shadow-[0_0_25px_rgba(255,183,0,0.4)] hover:brightness-110 transition-all">
            CONNECT ON WHATSAPP
          </button>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative">

          {/* TIMELINE */}
          <div className="relative pl-10 border-l-2 border-[#2A2A2A]">
            {/* Animated glowing line */}
            <div className="absolute left-[14px] top-0 w-[3px] h-full bg-gradient-to-b from-[#E1007E] via-[#FF7F00] via-[#00B2FF] to-[#9C27FF] blur-[1px] animate-pulse"></div>

            <div className="space-y-12 relative z-10">
              {steps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex gap-6 items-start"
                >
                  {/* Step Badge */}
                  <div
                    className="flex flex-col items-center relative"
                    style={{
                      filter: `drop-shadow(0 0 12px ${step.color}90)`,
                    }}
                  >
                    <div
                      className="w-12 h-12 flex items-center justify-center font-bold text-white rounded-xl shadow-xl"
                      style={{ backgroundColor: step.color }}
                    >
                      {step.id}
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3
                      className="text-lg font-semibold"
                      style={{ color: step.color }}
                    >
                      {step.title}
                    </h3>
                    <ul className="text-gray-300 text-sm mt-2 space-y-1">
                      {step.points.map((p, i) => (
                        <li key={i}>• {p}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* IMAGE SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center lg:justify-end relative"
          >
            <img
              src={Platform}
              alt="Blubit Platform 3D"
              className="w-[85%] md:w-[80%] lg:w-full drop-shadow-[0_0_50px_rgba(255,255,255,0.08)]"
            />
            {/* Floating glow orbs */}
            <div className="absolute -top-10 -right-8 w-32 h-32 bg-[#FFB700]/30 blur-3xl rounded-full animate-pulse"></div>
            <div className="absolute bottom-0 -left-6 w-28 h-28 bg-[#00B2FF]/20 blur-3xl rounded-full animate-pulse"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BlubitWorkflow;
