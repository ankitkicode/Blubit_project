import React from "react";
import { Mail, Facebook, Instagram, Youtube, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#121212] text-white rounded-t-3xl overflow-hidden">
    
      <div className="flex flex-col lg:flex-row justify-between items-center px-10 lg:px-20 py-14 bg-[#1A1A1A] rounded-t-3xl">
 
        <div className="max-w-lg">
          <h2 className="text-3xl lg:text-4xl font-semibold">
            Subscribe for latest <br /> updates & insights
          </h2>
          <p className="text-gray-400 text-sm mt-3">
            Pacific hate links travesty queen paramount in black pink attacks
            trenchant watermark newspaper Generating lapsage.
          </p>
        </div>

        <div className="mt-6 lg:mt-0 bg-white text-black rounded-2xl px-6 py-4 flex items-center w-full max-w-md shadow-md">
          <input
            type="email"
            placeholder="Email"
            className="flex-1 outline-none bg-transparent text-sm"
          />
          <button className="bg-black text-white text-sm px-5 py-2 rounded-full">
            Subscribe
          </button>
        </div>
      </div>

      <div className="w-full flex items-center justify-center py-8">
        <div className="w-1/3 h-[4px] bg-white"></div>
        <div className="mx-8 text-3xl font-bold text-white flex items-center gap-2">
          <span className="bg-[#FFB700] text-black px-3 py-1 rounded">B</span>
          <span>BluBit</span>
        </div>
        <div className="w-1/3 h-[4px] bg-white"></div>
      </div>

      <div className="px-10 lg:px-20 py-12 flex flex-col lg:flex-row justify-between gap-10">
      
        <div>
          <h3 className="text-lg font-medium mb-3">Contacts</h3>
          <p className="text-gray-300">+91 7024393158</p>
          <div className="flex gap-4 mt-4 text-gray-400">
            <Facebook size={18} />
            <Instagram size={18} />
            <Twitter size={18} />
            <Youtube size={18} />
          </div>
        </div>


        <div className="flex gap-20">
          <div>
            <h3 className="text-lg font-medium mb-3">Company</h3>
            <ul className="text-gray-300 space-y-2 text-sm">
              <li>About</li>
              <li>Expertise</li>
              <li>Sustainability</li>
              <li>News & Media</li>
              <li>Team</li>
              <li>Contacts</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-3">Services</h3>
            <ul className="text-gray-300 space-y-2 text-sm">
              <li>Demo</li>
              <li>Demo</li>
              <li>Demo</li>
              <li>Demo</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-[#1A1A1A] px-10 lg:px-20 py-4 flex flex-col lg:flex-row justify-between text-gray-400 text-xs">
        <p>©BluBitstudio. 2025. All rights reserved.</p>
        <p className="flex gap-4">
          <span>Terms of Use</span>
          <span>Privacy</span>
          <span>Environmental Policy</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
