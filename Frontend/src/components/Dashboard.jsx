import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();
    
    let user = {};
    try {
        const storedUser = localStorage.getItem('user');
        if (storedUser && storedUser !== "undefined") {
            user = JSON.parse(storedUser);
        }
    } catch (error) {
        console.error("Error parsing user data", error);
    }

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gym-dark p-6 md:p-12 max-w-7xl mx-auto pt-24">
            {/* Header */}
            <div className="flex justify-between items-center mb-12 animate-fade-in">
                <div>
                    <h1 className="text-3xl font-bold text-white">Hi, {user.name || 'Athlete'} 👋</h1>
                    <p className="text-gray-400 mt-1">Ready to crush your goals today?</p>
                </div>
                <button onClick={handleLogout} className="text-sm font-semibold text-gray-400 hover:text-white transition">
                    Sign Out
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Hero Card */}
                <div className="bg-gym-card rounded-3xl p-8 border border-white/5 relative overflow-hidden group hover:border-gym-blue/50 transition duration-500 shadow-2xl">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-gym-blue/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:bg-gym-blue/20 transition duration-500"></div>
                    
                    <div className="relative z-10">
                        <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-blue-500/20">
                            AI Powered
                        </span>
                        <h2 className="text-3xl font-bold text-white mb-3">Start Workout Session</h2>
                        <p className="text-gray-400 mb-8 max-w-sm leading-relaxed">
                            Select a workout from your daily plan to start real-time tracking.
                        </p>
                        
                        {/* FIX: Point to /plan instead of /workout so user selects exercise first */}
                        <Link to="/plan" className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20 hover:scale-105 active:scale-95">
                            View Plan & Start
                        </Link>
                    </div>
                </div>

                {/* Quick Stats (Static Demo) */}
                <div className="bg-gym-card rounded-3xl p-8 border border-white/5 flex flex-col justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white mb-6">Weekly Activity</h2>
                        <div className="flex items-end justify-between h-48 gap-2">
                            {[35, 60, 45, 80, 55, 75, 50].map((h, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                                    <div 
                                        style={{height: `${h}%`}} 
                                        className="w-full bg-gray-700 rounded-t-lg group-hover:bg-gym-accent transition-all duration-300 relative overflow-hidden"
                                    >
                                        <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-black/20 to-transparent"></div>
                                    </div>
                                    <span className="text-xs text-gray-500">{['M','T','W','T','F','S','S'][i]}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;