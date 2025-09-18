"use client";

import React from "react";

const SocialHomePage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-600 via-purple-700 to-pink-500 text-white overflow-hidden">
      
      {/* Navbar */}
      <header className="flex justify-center space-x-10 py-6 bg-black/30 backdrop-blur-md shadow-md sticky top-0 z-10">
        <a href="/" className="hover:text-yellow-300 transition font-semibold">Home</a>
        <a href="/about" className="hover:text-yellow-300 transition font-semibold">About</a>
        <a href="/contact" className="hover:text-yellow-300 transition font-semibold">Contact</a>
      </header>

      {/* Home Content */}
      <main className="flex flex-col justify-center items-center text-center min-h-screen px-6 space-y-8">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg animate-pulse">
          Welcome to Social Sphere 🌐
        </h1>
        <p className="text-gray-100 max-w-3xl text-lg md:text-xl leading-relaxed">
          Connect with friends, share your thoughts, explore ideas, and be part of an engaging community. 
          Your social journey starts here!
        </p>

        {/* Call-to-Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <a
            href="/about"
            className="px-8 py-3 bg-white text-purple-700 font-semibold rounded-xl shadow-lg hover:bg-yellow-400 hover:text-white transition transform hover:-translate-y-1"
          >
            About Us
          </a>
          <a
            href="/contact"
            className="px-8 py-3 bg-white text-purple-700 font-semibold rounded-xl shadow-lg hover:bg-green-400 hover:text-white transition transform hover:-translate-y-1"
          >
            Contact
          </a>
        </div>
      </main>

      {/* Floating Animated Circles */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full animate-ping-slow"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full animate-spin-slow"></div>
    </div>
  );
};

export default SocialHomePage;
