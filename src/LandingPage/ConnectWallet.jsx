import React from "react";
import {
  Slack,
  CalendarDays,
  Database,
  Link2,
  Wallet2,
  List,
  BarChart2,
  CheckSquare,
  Globe,
  Settings,
  Shield,
  Zap,
  Cpu,
  Feather,
  Bell,
} from "lucide-react";

const allIcons = [
  Slack, CalendarDays, Database, Link2, Wallet2, List, BarChart2,
  CheckSquare, Globe, Settings, Shield, Zap, Cpu, Feather, Bell, CheckSquare, Globe, Settings, Shield, Zap, Cpu, Feather, Bell
];

const colors = [
  { icon: "text-blue-400", border: "border-blue-400/30", bgHover: "hover:bg-blue-400/10" },
  { icon: "text-green-400", border: "border-green-400/30", bgHover: "hover:bg-green-400/10" },
  { icon: "text-purple-400", border: "border-purple-400/30", bgHover: "hover:bg-purple-400/10" },
  { icon: "text-pink-400", border: "border-pink-400/30", bgHover: "hover:bg-pink-400/10" },
  { icon: "text-yellow-400", border: "border-yellow-400/30", bgHover: "hover:bg-yellow-400/10" },
  { icon: "text-cyan-400", border: "border-cyan-400/30", bgHover: "hover:bg-cyan-400/10" },
];

const ConnectWallet = () => {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black py-20 px-4 text-center text-white">
      
      <style>
        {`
          @keyframes moveLeft {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); } /* Updated for seamless loop */
          }
          @keyframes moveRight {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); } /* Updated for seamless loop */
          }

          /* Loop banane ke liye in durations ko badha diya hai */
          .animate-moveLeft {
            animation: moveLeft 20s linear infinite; /* Increased duration and linear for continuous scroll */
          }
          .animate-moveRight {
            animation: moveRight 20s linear infinite; /* Increased duration and linear for continuous scroll */
          }
        `}
      </style>

      <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
        CONNECT YOUR
      </h1>
      <h2 className="mt-2 text-5xl font-extrabold leading-tight md:text-7xl">
        BROKER
      </h2>
      <h3 className="mt-4 text-6xl font-extrabold text-[#ffb300] drop-shadow-[0_0_20px_rgba(255,179,0,0.8)] md:text-8xl">
        WEB3 WALLET
      </h3>
      <div className="relative mt-16 w-full overflow-hidden"> 
        {Array.from({ length: 6 }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className={`flex flex-nowrap gap-4 py-2 ${ 
              rowIndex % 2 === 0 ? "animate-moveLeft" : "animate-moveRight"
            }`}
            style={{
                animationDelay: `-${rowIndex * 2}s`
            }}
          >
            {[...allIcons, ...allIcons].map((Icon, iconIndex) => { 
              const colorSet = colors[iconIndex % colors.length]; 
              return (
                <div
                  key={`${rowIndex}-${iconIndex}`}
                  className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl border ${colorSet.border} bg-black/40 transition-all duration-300 ${colorSet.bgHover} md:h-16 md:w-16`}
                >
                  <Icon className={`h-6 w-6 md:h-7 md:w-7 ${colorSet.icon}`} />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConnectWallet;

