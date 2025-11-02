import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react'; // ArrowRight को import करें
import logo from '../assets/logo.png'; // सुनिश्चित करें कि लोगो का पाथ सही है

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navItems = ['HOME', 'ABOUT US', 'SERVICE', 'COURSE', 'OFFER', 'FAQ', 'CONTACT'];

  return (
    <nav className="fixed top-0 z-50 w-full bg-black/20 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">

          {/* Logo */}
          <div className="flex-shrink-0">
            {/* रेफरेंस इमेज में लोगो और टेक्स्ट एक साथ हैं, इसलिए span हटा दिया गया है */}
            <img src={logo} alt="BluBit Logo" className="h-12 w-auto" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '')}`}
                  className={`
                    inline-block transition-all duration-300 text-sm font-medium uppercase
                    hover:-translate-y-0.5 /* <-- यह लिंक को ऊपर उठाएगा */
                    ${item === 'HOME' ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-400'}
                  `}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Desktop Button */}
          <div className="hidden md:block">
            {/* 'group' क्लास का इस्तेमाल किया गया है ताकि अंदर के आइकॉन को कंट्रोल कर सकें */}
            <button className="group cursor-pointer flex items-center gap-4 rounded-full border-2 border-white p-1 text-sm font-medium text-white transition-all duration-300 hover:bg-white hover:text-black">
              <span className="pl-4">Get Login</span>
              {/* आइकॉन के div पर भी 'group-hover' इफ़ेक्ट डाला गया है */}
              <div className="flex h-7 w-7 items-center justify-center rounded-full border border-white transition-colors duration-300 group-hover:border-black ">
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-rotate-45 " 
                />
              </div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center rounded-md p-2 text-white hover:text-yellow-400 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="border-t border-gray-800 bg-black/90 md:hidden">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '')}`}
                onClick={() => setIsMenuOpen(false)}
                className={`
                  block rounded-md px-3 py-2 text-base font-medium uppercase
                  ${item === 'HOME' ? 'text-yellow-400' : 'text-gray-300 hover:bg-gray-700 hover:text-yellow-400'}
                `}
              >
                {item}
              </a>
            ))}
             {/* Mobile Get Login Button */}
             <div className="px-2 pt-4 pb-4"> {/* Added pb-4 for spacing */}
                 <button className="group w-full flex items-center justify-center gap-2 rounded-full border-2 border-white px-6 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-white hover:text-black">
                    Get Login
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                 </button>
             </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
