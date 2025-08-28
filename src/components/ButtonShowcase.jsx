import React from "react";

const ButtonShowcase = () => (
  <section className="bg-white/80 backdrop-blur-lg rounded-2xl p-10 shadow-2xl border border-gray-200">
    <h3 className="text-3xl font-extrabold mb-8 text-gray-900 tracking-tight drop-shadow-lg">
      Button Styling
    </h3>
    <div className="flex flex-wrap gap-6 justify-center">
      <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-gray-200 to-gray-300 hover:from-gray-300 hover:to-gray-400 active:scale-95 px-7 py-3 transition-all duration-200 shadow-md border border-gray-300">
        <span className="material-icons text-gray-500">touch_app</span>
        Default
      </button>
      <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 active:scale-95 text-white px-7 py-3 transition-all duration-200 shadow-lg border border-blue-400">
        <span className="material-icons text-white">bolt</span>
        Primary
      </button>
      <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 active:scale-95 text-white px-7 py-3 transition-all duration-200 shadow-lg border border-green-400">
        <span className="material-icons text-white">check_circle</span>
        Success
      </button>
      <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-400 to-red-500 hover:from-pink-500 hover:to-red-600 active:scale-95 text-white px-7 py-3 transition-all duration-200 shadow-lg border border-pink-400">
        <span className="material-icons text-white">favorite</span>
        Love
      </button>
    </div>
    {/* Google Material Icons CDN */}
    <link
      href="https://fonts.googleapis.com/icon?family=Material+Icons"
      rel="stylesheet"
    />
  </section>
);

export default ButtonShowcase;
