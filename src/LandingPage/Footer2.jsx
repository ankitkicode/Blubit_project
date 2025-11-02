import React from "react";
import { Mail, ArrowRight } from "lucide-react";

const Footer2 = () => {
  return (
    <footer className="bg-[#0B0B0B] text-white px-6 md:px-16 lg:px-24 py-20 border-t border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">

        {/* LEFT SECTION */}
        <div>
          <h3 className="text-4xl md:text-5xl font-semibold leading-tight mb-8">
            Subscribe for latest updates & insights
          </h3>
          <p className="text-gray-400 max-w-lg mb-10">
            Get the latest insights on trading automation, AI-driven strategies,
            and financial technologies — straight to your inbox.
          </p>

          {/* EMAIL FORM */}
          <form className="relative w-full max-w-lg">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-[#121212] border border-[#1E1E1E] rounded-full px-6 py-4 text-sm focus:outline-none text-gray-300 placeholder-gray-500 pr-28"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#FFB700] to-[#FF7B00] text-black px-5 py-2.5 rounded-full font-semibold text-sm hover:brightness-110 transition-all flex items-center gap-2"
            >
              Subscribe <ArrowRight size={16} />
            </button>
          </form>
        </div>

        {/* RIGHT SECTION */}
        <div className="grid sm:grid-cols-3 gap-10">
          <div>
            <h4 className="text-gray-400 font-semibold mb-4 uppercase text-xs tracking-wider">
              Contact
            </h4>
            <p className="text-white font-medium mb-2">+91 7024 393 158</p>
            <div className="flex items-center gap-4 text-gray-400">
              <a href="#" className="hover:text-[#FFB700] transition-all">X</a>
              <a href="#" className="hover:text-[#FFB700] transition-all">LinkedIn</a>
              <a href="#" className="hover:text-[#FFB700] transition-all">YouTube</a>
              <a href="#" className="hover:text-[#FFB700] transition-all">Instagram</a>
            </div>
          </div>

          <div>
            <h4 className="text-gray-400 font-semibold mb-4 uppercase text-xs tracking-wider">
              Company
            </h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-[#FFB700] transition-all">About</a></li>
              <li><a href="#" className="hover:text-[#FFB700] transition-all">Expertise</a></li>
              <li><a href="#" className="hover:text-[#FFB700] transition-all">Sustainability</a></li>
              <li><a href="#" className="hover:text-[#FFB700] transition-all">News & Media</a></li>
              <li><a href="#" className="hover:text-[#FFB700] transition-all">Team</a></li>
              <li><a href="#" className="hover:text-[#FFB700] transition-all">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-400 font-semibold mb-4 uppercase text-xs tracking-wider">
              Services
            </h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-[#FFB700] transition-all">Trading Bot</a></li>
              <li><a href="#" className="hover:text-[#FFB700] transition-all">Forex</a></li>
              <li><a href="#" className="hover:text-[#FFB700] transition-all">Crypto</a></li>
              <li><a href="#" className="hover:text-[#FFB700] transition-all">Indices</a></li>
              <li><a href="#" className="hover:text-[#FFB700] transition-all">Stocks</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="max-w-7xl mx-auto mt-16 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 border-t border-[#1A1A1A] pt-8">
        <p>© {new Date().getFullYear()} Blubit. All rights reserved.</p>
        <div className="flex items-center gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-[#FFB700] transition-all">Privacy Policy</a>
          <a href="#" className="hover:text-[#FFB700] transition-all">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer2;
