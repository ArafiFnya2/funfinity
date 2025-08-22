import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-transparent p-4 fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <img className="w-40" src="./assets/logo.png" alt="Logo" />
        <ul className="flex space-x-6">
          <li>
            <a href="#" className="text-gray-800 hover:text-black transition">Home</a>
          </li>
          <li>
            <a href="#" className="text-gray-800 hover:text-black transition">About Us</a>
          </li>
          <li>
            <a href="#" className="text-gray-800 hover:text-black transition">Program</a>
          </li>
          <li>
            <a href="#" className="text-gray-800 hover:text-black transition">Contact</a>
          </li>
        </ul>
      <img className="w-14" src="./assets/moon.png"/>
      </div>
    </nav>
  );
};

export default Navbar;
