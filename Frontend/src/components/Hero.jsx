import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[80vh] text-center">
      
      {/* Animated Glow Behind Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] -z-10"></div>

      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 animate-fade-in">
        Train Smarter with <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
          Artificial Intelligence
        </span>
      </h1>

      <p className="text-xl text-gray-400 max-w-2xl mb-10 animate-fade-in delay-100">
        Generate personalized workout plans, track your progress, and correct your form in real-time using computer vision.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 animate-fade-in delay-200">
        <Link 
          to="/plan" 
          className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-500/30 transition transform hover:-translate-y-1"
        >
          Generate Workout
        </Link>
        
        <Link 
          to="/about" 
          className="px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white rounded-xl font-bold text-lg border border-gray-700 transition transform hover:-translate-y-1"
        >
          How it Works
        </Link>
      </div>

      {/* Feature Grid Preview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 text-left w-full">
        <div className="p-6 bg-gray-800/50 backdrop-blur border border-white/10 rounded-2xl hover:border-blue-500/50 transition">
          <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center text-2xl mb-4">💪</div>
          <h3 className="text-xl font-bold text-white mb-2">AI Planner</h3>
          <p className="text-gray-400">Get a 30-day schedule tailored to your exact body type and goals.</p>
        </div>
        <div className="p-6 bg-gray-800/50 backdrop-blur border border-white/10 rounded-2xl hover:border-green-500/50 transition">
          <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center text-2xl mb-4">📷</div>
          <h3 className="text-xl font-bold text-white mb-2">Form Vision</h3>
          <p className="text-gray-400">Use your camera to count reps and check your posture instantly.</p>
        </div>
        <div className="p-6 bg-gray-800/50 backdrop-blur border border-white/10 rounded-2xl hover:border-purple-500/50 transition">
          <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center text-2xl mb-4">📊</div>
          <h3 className="text-xl font-bold text-white mb-2">Smart Stats</h3>
          <p className="text-gray-400">Track your weight, BMI, and workout consistency over time.</p>
        </div>
      </div>

    </div>
  );
};

export default Hero;