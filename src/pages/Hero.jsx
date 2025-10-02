import React from "react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-white bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500">
      
      <h1 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg transform transition duration-500 hover:scale-105">
      Taskly
      </h1>

      
      <p className="max-w-xl text-center text-lg md:text-xl mb-8 opacity-90 transition duration-500 hover:opacity-100">
        Manage notes and tasks securely — fast, modern, and scalable. Built with React,
        TailwindCSS, and Node.js.
      </p>

      
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm">
        <button
          onClick={() => navigate("/signup")}
          className="w-full sm:w-auto bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:bg-yellow-300"
        >
          Get Started
        </button>
        <button
          onClick={() => navigate("/login")}
          className="w-full sm:w-auto bg-white text-indigo-600 font-semibold px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:bg-gray-100"
        >
          Login
        </button>
      </div>

      
      <div className="absolute top-10 right-10 w-24 h-24 bg-white/10 rounded-full blur-3xl animate-pulse hidden md:block"></div>
      <div className="absolute bottom-10 left-10 w-32 h-32 bg-white/5 rounded-full blur-3xl animate-pulse hidden md:block"></div>
    </div>
  );
}
