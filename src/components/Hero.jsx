import React from "react";
import reactLogo from "../assets/react.svg";

const Hero = () => (
  <section className="relative text-center py-16 flex flex-col items-center justify-center overflow-hidden">
    {/* Decorative blurred background shape */}
    <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-30 blur-3xl rounded-full z-0"></div>
    <h2 className="relative z-10 text-2xl md:text-4xl lg:text-6xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-10 drop-shadow-xl tracking-tight animate-gradient-x">
      Tailwind CSS Components
    </h2>
    <div className="flex justify-center relative z-10">
      <div className="rounded-xl shadow-2xl overflow-hidden transform transition-transform hover:scale-110 hover:rotate-3 duration-300 bg-white/30 backdrop-blur-lg p-4">
        <img
          src={reactLogo}
          alt="React Logo"
          className="w-36 h-36 object-cover animate-bounce-slow"
        />
      </div>
    </div>
    {/* Custom animation for gradient headline */}
    <style>{`
      @keyframes gradient-x {
        0%, 100% { background-position: left; }
        50% { background-position: right; }
      }
      .animate-gradient-x {
        background-size: 200% 200%;
        animation: gradient-x 6s ease-in-out infinite;
      }
      @keyframes bounce-slow {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-16px); }
      }
      .animate-bounce-slow {
        animation: bounce-slow 2.5s infinite;
      }
    `}</style>
  </section>
);

export default Hero;
