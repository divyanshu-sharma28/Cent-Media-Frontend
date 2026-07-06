import React, { useState } from "react";
import "../index.css";
import { Link } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
<nav className="fixed top-0 left-0 w-full bg-[#F2D761] reveal-up backdrop-blur-md px-6 py-4 z-50">
<div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo & Company Name */}
        <div className="flex gap-2 items-center">
          <img
            src="/cn.svg"
            alt="Company Logo"
            className="w-auto h-20 object-contain"
          />
          <h1 className="text-3xl font-bold text-gray-800">
            Cent Media
          </h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <Link to="/" className="text-black text-xl font-bold underline-white">
            Home
          </Link>
          <Link to="/services" className="text-black text-xl font-bold underline-white">
            Services
          </Link>
          <Link to="/creators" className="text-black text-xl font-bold underline-white">
            Creators
          </Link>
          <Link to="/about" className="text-black text-xl font-bold underline-white">
            About
          </Link>
          <Link to="/contact" className="text-black text-xl font-bold underline-white">
            Contact
          </Link>
        </div>


        
        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-7 h-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4">
          <Link to="/" className="text-black text-lg font-bold underline-white">
            Home
          </Link>
          <Link to="/services" className="text-black text-lg font-bold underline-white">
            Services
          </Link>
          <Link to="/creators" className="text-black text-lg font-bold underline-white">
            Exclusive Creators
          </Link>
          <Link to="/about" className="text-black text-lg font-bold underline-white">
            About
          </Link>
          <Link to="/contact" className="text-black text-lg font-bold underline-white">
            Contact
          </Link>

        </div>
      )}
    </nav>
  );
};

export default Header;