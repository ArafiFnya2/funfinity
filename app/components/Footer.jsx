import React from "react";

const Footer = () => (
  <footer className="bg-[#181716] text-white px-6 md:px-20 py-10">
    <div className="flex flex-col md:flex-row justify-between items-start gap-10">
      <div className="max-w-sm">
        <img src="/assets/logo.png" alt="Funfinity Logo" className="w-36 mb-4" />
        <p className="text-gray-300 text-sm">
          At Funfinity, we believe that learning doesn’t have to be stressful.
          In fact, it can be fun, enjoyable, and addictive!
        </p>
      </div>
    </div>
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-8">
      <nav className="flex gap-6 text-sm mb-6 md:mb-0">
        <a href="/" className="hover:text-[#FFD84D]">Home</a>
        <a href="/about" className="hover:text-[#FFD84D]">About Us</a>
        <a href="/program" className="hover:text-[#FFD84D]">Program</a>
        <a href="/contact" className="hover:text-[#FFD84D]">Contact</a>
      </nav>
      <div className="flex gap-4">
        <a href="#" className="hover:opacity-80">
          <img src="/assets/facebook.png" alt="Facebook" className="w-6" />
        </a>
        <a href="#" className="hover:opacity-80">
          <img src="/assets/instagram.png" alt="Instagram" className="w-6" />
        </a>
        <a href="#" className="hover:opacity-80">
          <img src="/assets/tiktok.png" alt="TikTok" className="w-6" />
        </a>
        <a href="#" className="hover:opacity-80">
          <img src="/assets/X.png" alt="X" className="w-6" />
        </a>
      </div>
    </div>

    <hr className="border-t border-gray-700 my-6" />
    <div className="flex flex-col md:flex-row justify-between text-xs text-gray-400 gap-2">
      <p>© {new Date().getFullYear()} FunFinity. All Rights Reserved</p>
      <p>Hong Kong, Sham Shui Po, Un Chau St, 213號, Manor Centre Block 7, 商場中庭</p>
    </div>
  </footer>
);

export default Footer;
