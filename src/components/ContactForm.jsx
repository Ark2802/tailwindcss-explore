import React, { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      setError("Please fill in all fields.");
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
    setError("");
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <section className="bg-white/80 backdrop-blur-lg rounded-2xl p-10 shadow-2xl border border-gray-200">
      <h3 className="text-3xl font-extrabold mb-8 text-gray-900 tracking-tight drop-shadow-lg">
        Contact Form
      </h3>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-8">
        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded-lg mb-4 border border-red-300 animate-pulse">
            {error}
          </div>
        )}
        {submitted && (
          <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg mb-4 border border-green-300 animate-pulse">
            Thank you! Your message has been sent.
          </div>
        )}
        {/* Floating label input */}
        <div className="relative">
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className={`peer w-full px-4 py-3 border-2 rounded-xl bg-white/60 focus:bg-white/90 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium placeholder-transparent ${
              error && !formData.name ? "border-red-400" : "border-gray-300"
            }`}
            placeholder="Name"
            autoComplete="off"
          />
          <label
            htmlFor="name"
            className="absolute left-4 top-3 text-gray-500 pointer-events-none transition-all duration-200 peer-focus:-top-5 peer-focus:text-blue-600 peer-focus:text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 bg-white/80 px-1 rounded"
          >
            Name
          </label>
        </div>
        <div className="relative">
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className={`peer w-full px-4 py-3 border-2 rounded-xl bg-white/60 focus:bg-white/90 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium placeholder-transparent ${
              error && !formData.email ? "border-red-400" : "border-gray-300"
            }`}
            placeholder="Email"
            autoComplete="off"
          />
          <label
            htmlFor="email"
            className="absolute left-4 top-3 text-gray-500 pointer-events-none transition-all duration-200 peer-focus:-top-5 peer-focus:text-blue-600 peer-focus:text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 bg-white/80 px-1 rounded"
          >
            Email
          </label>
        </div>
        <div className="relative">
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className={`peer w-full px-4 py-3 border-2 rounded-xl bg-white/60 focus:bg-white/90 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium placeholder-transparent ${
              error && !formData.password ? "border-red-400" : "border-gray-300"
            }`}
            placeholder="Password"
            autoComplete="off"
          />
          <label
            htmlFor="password"
            className="absolute left-4 top-3 text-gray-500 pointer-events-none transition-all duration-200 peer-focus:-top-5 peer-focus:text-blue-600 peer-focus:text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 bg-white/80 px-1 rounded"
          >
            Password
          </label>
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 active:scale-95 text-white py-3 px-4 rounded-xl transition-all font-bold shadow-lg border border-blue-400"
        >
          Submit
        </button>
      </form>
    </section>
  );
};

export default ContactForm;
