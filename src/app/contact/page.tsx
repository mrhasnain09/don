"use client";

import React from "react";

const ContactPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-600 via-purple-700 to-pink-500 text-white overflow-hidden">

      {/* Navbar */}
      <header className="flex justify-center space-x-10 py-6 bg-black/30 backdrop-blur-md shadow-md sticky top-0 z-10">
        <a href="/" className="hover:text-yellow-300 transition font-semibold">Home</a>
        <a href="/about" className="hover:text-yellow-300 transition font-semibold">About</a>
        <a href="/contact" className="hover:text-yellow-300 transition font-semibold">Contact</a>
      </header>

      {/* Contact Content */}
      <main className="flex flex-col justify-center items-center text-center min-h-screen px-6 py-12 space-y-12">
        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-red-400 to-pink-500 animate-pulse drop-shadow-lg">
          Get in Touch ✉️
        </h1>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full max-w-4xl">
          <div className="bg-white/10 p-8 rounded-xl shadow-lg hover:bg-white/20 transition">
            <h2 className="text-2xl font-semibold text-yellow-300 mb-2">Email</h2>
            <p className="text-gray-100">contact@socialsphere.com</p>
          </div>
          <div className="bg-white/10 p-8 rounded-xl shadow-lg hover:bg-white/20 transition">
            <h2 className="text-2xl font-semibold text-yellow-300 mb-2">Phone</h2>
            <p className="text-gray-100">+92 300 1234567</p>
          </div>
        </div>

        {/* Contact Form */}
        <form className="bg-white/10 p-8 rounded-xl shadow-lg w-full max-w-lg flex flex-col space-y-4 backdrop-blur-sm">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 rounded-lg bg-white/20 text-white outline-none placeholder-gray-200"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-lg bg-white/20 text-white outline-none placeholder-gray-200"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-white/20 text-white outline-none resize-none h-32 placeholder-gray-200"
          />
          <button
            type="submit"
            className="w-full py-3 bg-yellow-400 text-purple-700 font-semibold rounded-xl hover:bg-yellow-500 transition transform hover:-translate-y-1"
          >
            Send Message
          </button>
        </form>
      </main>

      {/* Floating Animated Shapes */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/10 rounded-full animate-ping-slow"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full animate-spin-slow"></div>
    </div>
  );
};

export default ContactPage;
