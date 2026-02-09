import React, { useState } from 'react';
import api from '../api'; // <--- Import the new API helper
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Use the centralized API helper
      const res = await api.post('/auth/register', formData);
      
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      window.dispatchEvent(new Event("storage"));
      navigate('/profile-setup');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || 'Registration Failed. Ensure Backend is running.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-md bg-gray-800/80 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-2xl">
        <h2 className="text-3xl font-bold text-center text-white mb-6">Create Account</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-gray-300 text-sm">Username</label>
            <input type="text" className="w-full bg-gray-900/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-green-500 outline-none mt-1"
              onChange={(e) => setFormData({...formData, username: e.target.value})} required />
          </div>
          <div>
            <label className="text-gray-300 text-sm">Email</label>
            <input type="email" className="w-full bg-gray-900/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-green-500 outline-none mt-1"
              onChange={(e) => setFormData({...formData, email: e.target.value})} required />
          </div>
          <div>
            <label className="text-gray-300 text-sm">Password</label>
            <input type="password" className="w-full bg-gray-900/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-green-500 outline-none mt-1"
              onChange={(e) => setFormData({...formData, password: e.target.value})} required />
          </div>
          
          <button type="submit" className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg transition shadow-lg">
            Sign Up
          </button>
        </form>
        
        <p className="mt-6 text-center text-gray-400">
          Already have an account? <Link to="/login" className="text-green-400 hover:text-green-300">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;