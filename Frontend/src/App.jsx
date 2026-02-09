import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard'; 
import WorkoutSession from './components/WorkoutSession';
import About from './components/About';
import Login from './pages/Login';
import Register from './pages/Register';
import ProfileSetup from './pages/ProfileSetup';
import AIWorkoutPlan from './components/AIWorkoutPlan';
import UserProfile from './pages/UserProfile';

// Protected Route Logic
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen relative bg-gym-dark flex flex-col font-sans text-slate-200">
        <Navbar />
        <main className="flex-grow pt-8">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/workout" element={<ProtectedRoute><WorkoutSession /></ProtectedRoute>} />
            <Route path="/plan" element={<ProtectedRoute><AIWorkoutPlan /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
            <Route path="/profile-setup" element={<ProtectedRoute><ProfileSetup /></ProtectedRoute>} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <footer className="border-t border-gray-800 py-8 bg-gym-dark mt-auto text-center text-gray-500">
          <p>&copy; 2025 GymAI. Powered by MediaPipe & React.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;