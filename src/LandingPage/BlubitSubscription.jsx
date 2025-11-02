import React from "react";
// Lucide se arrow import kar rahe hain
import { ArrowRight } from 'lucide-react';

// Aapka original logo import
import logo from "../assets/logo.png";

// SVG Wave Pattern (Reference image jaisa)
const wavePattern = "data:image/svg+xml,%3Csvg width='200' height='100' viewBox='0 0 200 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg stroke='%23000000' stroke-opacity='0.1' stroke-width='1' fill='none'%3E%3Cpath d='M -50 50 Q -25 20, 0 50 T 50 50 T 100 50 T 150 50 T 200 50 T 250 50' /%3E%3Cpath d='M -50 60 Q -25 30, 0 60 T 50 60 T 100 60 T 150 60 T 200 60 T 250 60' /%3E%3Cpath d='M -50 70 Q -25 40, 0 70 T 50 70 T 100 70 T 150 70 T 200 70 T 250 70' /%3E%3Cpath d='M -50 80 Q -25 50, 0 80 T 50 80 T 100 80 T 150 80 T 200 80 T 250 80' /%3E%3C/g%3E%3C/svg%3E";

const BlubitSubscription = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-6 py-16 text-white">
      <div className="grid w-full max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">

        {/* Left Side - Logo + Text */}
        <div className="space-y-10">
          <div className="flex items-center gap-4">
            <img
              src={logo} // Placeholder ki jagah aapka logo
              alt="Blubit Logo"
              className="w-20 h-20 object-contain rounded-lg" // Rounded-lg rakha hai taaki placeholder jaisa hi lage
            />
            <h1 className="text-5xl font-extrabold tracking-tight">BLUBIT</h1>
          </div>

          <h2 className="text-4xl font-black leading-none tracking-tight md:text-8xl">
            CHOOSE<br />
            YOUR<br />
            BLUBIT<br />
            SUBSCRIPTION
          </h2>
        </div>

{/* Right Side - Pricing Cards */}
        <div className="space-y-8">

          {/* BASIC PLAN (Refactored Layout) */}
          <div className="flex flex-col rounded-3xl bg-white p-8 text-black shadow-lg md:flex-row md:items-start md:justify-between">
            {/* Col 1: Title */}
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-semibold">Basic</h3>
              <p className="text-sm text-gray-600">Great for private individuals</p>
            </div>
            {/* Col 2: List */}
            <ul className="mb-6 text-sm text-gray-800 md:mb-0 md:ml-4">
              <li>• 1 User</li>
              <li>• Unlimited Projects</li>
              <li>• Download prototypes</li>
              <li>• 1 GB workspace</li>
            </ul>
            {/* Col 3: Price & Button */}
            <div className="flex flex-col items-start md:items-end">
              <p className="mb-4 text-3xl font-extrabold">Free</p>
              <button className="flex items-center gap-2 rounded-full border border-gray-400 px-4 py-2 text-xs font-semibold text-black transition-all hover:bg-gray-100">
                <ArrowRight size={14} /> Get started
              </button>
            </div>
          </div>

          {/* PREMIUM PLAN (Refactored Layout) */}
          <div 
            className="relative flex flex-col overflow-hidden rounded-3xl bg-[#f2f2f2] p-8 text-black shadow-lg md:flex-row md:items-start md:justify-between"
            style={{
              backgroundImage: `url("${wavePattern}")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'bottom left',
              backgroundSize: '100% auto'
            }}
          >
            {/* Popular Tag */}
            <div className="absolute left-6 top-6 z-10">
              <span className="rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-semibold">
                Popular
              </span>
            </div>

            {/* Col 1: Title */}
            <div className="mb-6 md:mb-0">
              <h3 className="pt-10 text-2xl font-semibold">Premium</h3>
              <p className="text-sm text-gray-600">14 days free period</p>
            </div>
            {/* Col 2: List */}
            <ul className="mb-6 text-sm text-gray-800 md:mb-0 md:ml-4 md:pt-10">
              <li>• 3 Users</li>
              <li>• Unlimited Projects</li>
              <li>• Download prototypes</li>
              <li>• 100 GB workspace</li>
            </ul>
            {/* Col 3: Price & Button */}
            <div className="flex flex-col items-start md:items-end md:pt-10">
              <p className="mb-4 text-3xl font-extrabold">
                $99<span className="text-base font-normal text-gray-600">/mo</span>
              </p>
              <button className="flex items-center gap-2 rounded-full bg-black px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-gray-800">
                <ArrowRight size={14} /> Get started
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BlubitSubscription;

