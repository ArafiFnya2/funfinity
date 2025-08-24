"use client";
import React, { useState } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="bg-[#F9EDDD] p-4 fixed text-center w-full top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <img className="w-40" src="./assets/logo.png" alt="Logo" />
        <button
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-7 h-1 bg-gray-800 mb-1 rounded transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-7 h-1 bg-gray-800 mb-1 rounded transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-7 h-1 bg-gray-800 rounded transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
        <ul className="hidden md:flex space-x-6 items-center md:justify-center text-center w-full">
          <li>
            <a href="#" className="text-gray-800 hover:text-black transition">Home</a>
          </li>
          <li>
            <a href="#about" className="text-gray-800 hover:text-black transition">About Us</a>
          </li>
          <li>
            <a href="#programs" className="text-gray-800 hover:text-black transition">Program</a>
          </li>
          <li>
            <a href="#gallery" className="text-gray-800 hover:text-black transition">Gallery</a>
          </li>
        </ul>
        <ul
          className={`md:hidden flex flex-col absolute top-16 left-0 w-full bg-[#F9EDDD] py-6 z-40
            ${menuOpen ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-0 pointer-events-none'}
            transition-all duration-300 origin-top text-center`
          }
        >
          <li>
            <a href="#" className="text-gray-800 hover:text-black transition">Home</a>
          </li>
          <li>
            <a href="#about" className="text-gray-800 hover:text-black transition">About Us</a>
          </li>
          <li>
            <a href="#programs" className="text-gray-800 hover:text-black transition">Program</a>
          </li>
          <li>
            <a href="#gallery" className="text-gray-800 hover:text-black transition">Gallery</a>
          </li>
          <li className="mt-4">
            <img className="w-14 mx-auto opacity-0" src="./assets/moon.png" alt="Moon" />
          </li>
        </ul>
        <img className="w-14 hidden md:block opacity-0" src="./assets/moon.png" alt="Moon" />
      </div>
    </nav>
  );
};

export default Navbar;
