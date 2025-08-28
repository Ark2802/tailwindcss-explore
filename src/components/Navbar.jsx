import React from "react";

const Navbar = () => (
  <nav className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 shadow-lg border-b border-white/20 backdrop-blur-md bg-opacity-80 p-4">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
      <h1 className="text-3xl font-extrabold text-white drop-shadow-lg tracking-wide">
        TailwindCSS Explorer
      </h1>
      <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6">
        <a
          href="#"
          className="text-white/80 hover:text-white font-semibold px-4 py-2 rounded transition-all duration-200 bg-white/10 hover:bg-white/20 shadow-sm border border-transparent hover:border-white/30"
        >
          Home
        </a>
        <a
          href="#"
          className="text-white/80 hover:text-white font-semibold px-4 py-2 rounded transition-all duration-200 bg-white/10 hover:bg-white/20 shadow-sm border border-transparent hover:border-white/30"
        >
          About
        </a>
        <a
          href="#"
          className="text-white/80 hover:text-white font-semibold px-4 py-2 rounded transition-all duration-200 bg-white/10 hover:bg-white/20 shadow-sm border border-transparent hover:border-white/30"
        >
          Contact
        </a>
      </div>
    </div>
  </nav>
);

export default Navbar;
