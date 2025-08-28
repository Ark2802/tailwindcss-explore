import React from "react";
import viteLogo from "/vite.svg";

const FeaturesGrid = () => (
  <section className="bg-white/80 backdrop-blur-lg rounded-2xl p-10 shadow-2xl border border-gray-200">
    <h3 className="text-3xl font-extrabold mb-10 text-gray-900 tracking-tight drop-shadow-lg">
      Features Grid
    </h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div
          key={item}
          className="relative bg-white/70 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 group hover:scale-105"
        >
          <div className="relative">
            <img
              src={viteLogo}
              alt={`Feature ${item}`}
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-400/30 via-purple-400/30 to-pink-400/30 opacity-0 group-hover:opacity-80 transition-opacity duration-300"></div>
          </div>
          <div className="p-7">
            <h4 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-purple-700 transition-colors">
              Feature {item}
            </h4>
            <p className="text-gray-600 mb-4 group-hover:text-gray-800 transition-colors">
              This is a description of feature {item}. It showcases the power of
              Tailwind CSS.
            </p>
            <button className="rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-5 py-2 transition-all duration-200 shadow-md border border-blue-400 active:scale-95">
              Learn More
            </button>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default FeaturesGrid;
