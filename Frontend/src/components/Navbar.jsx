import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-gray-900/95 backdrop-blur-md border-b border-white/10 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* LEFT: LOGO */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold italic tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
              GYM AI
            </Link>
          </div>

          {/* MIDDLE: MAIN LINKS */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-300 hover:text-white transition font-medium">Home</Link>
            <Link to="/about" className="text-gray-300 hover:text-white transition font-medium">About</Link>
            
            {/* --- NEW PRICING LINK --- */}
            <Link to="/pricing" className="text-gray-300 hover:text-white transition font-medium">Pricing</Link>
          </div>

          {/* RIGHT: AUTH BUTTONS */}
          <div className="flex items-center gap-4">
            {token ? (
              <>
                <Link to="/workout" className="text-gray-300 hover:text-blue-400 font-medium transition">Dashboard</Link>
                <Link to="/profile" className="text-gray-300 hover:text-blue-400 font-medium transition">Profile</Link>
                <button 
                  onClick={handleLogout} 
                  className="ml-2 bg-red-500/10 hover:bg-red-600 text-red-500 hover:text-white border border-red-500/50 px-4 py-2 rounded-lg transition text-sm font-bold"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-gray-300 hover:text-white transition font-medium">Login</Link>
                <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-lg shadow-blue-500/30 transition font-bold text-sm">
                  Register
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;