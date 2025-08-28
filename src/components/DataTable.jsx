import React from "react";

const DataTable = () => (
  <section className="bg-white/80 backdrop-blur-lg rounded-2xl p-10 shadow-2xl border border-gray-200">
    <h3 className="text-3xl font-extrabold mb-8 text-gray-900 tracking-tight drop-shadow-lg">
      Data Table
    </h3>
    <div className="overflow-x-auto">
      <table className="w-full border-separate border-spacing-0 rounded-2xl overflow-hidden shadow-xl">
        <thead>
          <tr className="bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100">
            <th className="px-6 py-4 text-left font-semibold text-gray-700">
              Name
            </th>
            <th className="px-6 py-4 text-left font-semibold text-gray-700">
              Role
            </th>
            <th className="px-6 py-4 text-left font-semibold text-gray-700">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-white even:bg-gray-50 hover:bg-blue-50 transition-all duration-200">
            <td className="px-6 py-4 rounded-l-xl">John Doe</td>
            <td className="px-6 py-4">Developer</td>
            <td className="px-6 py-4 rounded-r-xl">Active</td>
          </tr>
          <tr className="bg-white even:bg-gray-50 hover:bg-blue-50 transition-all duration-200">
            <td className="px-6 py-4 rounded-l-xl">Jane Smith</td>
            <td className="px-6 py-4">Designer</td>
            <td className="px-6 py-4 rounded-r-xl">Active</td>
          </tr>
          <tr className="bg-white even:bg-gray-50 hover:bg-blue-50 transition-all duration-200">
            <td className="px-6 py-4 rounded-l-xl">Bob Johnson</td>
            <td className="px-6 py-4">Manager</td>
            <td className="px-6 py-4 rounded-r-xl">Inactive</td>
          </tr>
          <tr className="bg-white even:bg-gray-50 hover:bg-blue-50 transition-all duration-200">
            <td className="px-6 py-4 rounded-l-xl">Alice Brown</td>
            <td className="px-6 py-4">Analyst</td>
            <td className="px-6 py-4 rounded-r-xl">Active</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
);

export default DataTable;
