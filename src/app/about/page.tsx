"use client";

import React from "react";

const AboutPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-500 via-purple-700 to-indigo-600 text-white overflow-hidden">

      {/* Navbar */}
      <header className="flex justify-center space-x-10 py-6 bg-black/30 backdrop-blur-md shadow-md sticky top-0 z-10">
        <a href="/" className="hover:text-yellow-300 transition font-semibold">Home</a>
        <a href="/about" className="hover:text-yellow-300 transition font-semibold">About</a>
        <a href="/contact" className="hover:text-yellow-300 transition font-semibold">Contact</a>
      </header>

      {/* About Content */}
      <main className="flex flex-col justify-center items-center text-center min-h-screen px-6 space-y-10">
        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-red-400 to-pink-500 animate-pulse drop-shadow-lg">
          About Social Sphere 🌐
        </h1>

        {/* Description */}
        <p className="text-gray-100 max-w-4xl text-lg md:text-xl leading-relaxed">
          Welcome to <span className="font-semibold text-white">Social Sphere</span>, your ultimate social platform to connect, share, and engage.  
          Here, we believe in creating a vibrant community where every individual’s voice matters.  
          Our mission is to empower you with the tools to express yourself, explore ideas, and make meaningful connections.
        </p>

        <p className="text-gray-100 max-w-4xl text-lg md:text-xl leading-relaxed">
          From discovering new friends to joining exciting discussions, our platform is designed to be interactive, intuitive, and inspiring.  
          Every feature, from the seamless navigation to engaging content sections, is crafted to provide an immersive user experience.  
          Join us today and become part of a community that celebrates creativity, collaboration, and growth.
        </p>

        {/* Call-to-Action */}
        <a
          href="/"
          className="px-8 py-4 bg-white text-purple-700 font-semibold rounded-xl shadow-lg hover:bg-yellow-400 hover:text-white transition transform hover:-translate-y-1"
        >
          Back to Home
        </a>
      </main>

      {/* Floating Animated Shapes */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/10 rounded-full animate-ping-slow"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full animate-spin-slow"></div>
    </div>
  );
};

export default AboutPage;
