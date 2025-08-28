import React from "react";

const items = [
  { text: "Explore Tailwind utilities", icon: "build" },
  { text: "Create responsive designs", icon: "devices" },
  { text: "Build beautiful interfaces", icon: "palette" },
  { text: "Master CSS frameworks", icon: "school" },
];

const StyledList = () => (
  <section className="bg-white/80 backdrop-blur-lg rounded-2xl p-10 shadow-2xl border border-gray-200">
    <h3 className="text-3xl font-extrabold mb-8 text-gray-900 tracking-tight drop-shadow-lg">
      Styled List
    </h3>
    <ul className="pl-0 space-y-3">
      {items.map((item, idx) => (
        <li
          key={item.text}
          className={`flex items-center gap-3 px-5 py-4 rounded-xl transition-all duration-200 cursor-pointer border-l-4 hover:border-blue-500 shadow-sm ${
            idx % 2 === 0 ? "bg-gray-50" : "bg-white"
          } hover:bg-blue-50`}
        >
          <span className="material-icons text-blue-500 text-2xl">
            {item.icon}
          </span>
          <span className="font-medium text-gray-700 hover:text-blue-700">
            {item.text}
          </span>
        </li>
      ))}
    </ul>
    {/* Google Material Icons CDN */}
    <link
      href="https://fonts.googleapis.com/icon?family=Material+Icons"
      rel="stylesheet"
    />
  </section>
);

export default StyledList;
