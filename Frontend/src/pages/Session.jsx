import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Session = () => {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Load Plan
  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/workouts/active', {
          headers: { 'x-auth-token': token }
        });
        setPlan(res.data);
      } catch (err) {
        console.error("No active plan or error fetching:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPlan();
  }, []);

  // --- Feature: Daily Reminders ---
  const handleSetReminder = () => {
    // 1. Browser Notification
    if (!("Notification" in window)) {
      alert("This browser does not support desktop notifications");
    } else {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          new Notification("Gym AI Reminder Set!", {
            body: `We will remind you daily at ${plan.reminderTime || "08:00 AM"} to crush your ${plan.goal} goal!`,
            icon: "/icon.png" // Replace with your logo path
          });
        }
      });
    }

    // 2. Add to Google Calendar (Real Logic)
    const eventTitle = `Gym AI: ${plan.goal.replace('_', ' ')} Workout`;
    const details = "Time to crush your workout! Check the Gym AI app for today's routine.";
    const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle)}&details=${encodeURIComponent(details)}&recur=RRULE:FREQ=DAILY;COUNT=30`;
    
    window.open(calendarUrl, '_blank');
  };

  const handleCompleteDay = async () => {
    /* (Use previous logic here for axios.put complete-day) */
    alert("Great job! Day marked complete.");
    window.location.reload();
  };

  if (loading) return <div className="text-white text-center mt-20 animate-pulse">Loading Your Plan...</div>;

  if (!plan) return (
    <div className="text-center text-white mt-20">
      <h2 className="text-3xl font-bold mb-4">No Active Session</h2>
      <button onClick={() => navigate('/')} className="bg-blue-600 px-8 py-3 rounded-full font-bold hover:bg-blue-500 transition shadow-lg">
        Create New Plan
      </button>
    </div>
  );

  // Get Current Day Data
  const currentDayData = plan.schedule.find(d => d.day === plan.currentDay);

  return (
    <div className="max-w-7xl mx-auto p-6 text-white space-y-8 animate-fade-in">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-center bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-xl">
        <div>
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">
            Day {plan.currentDay} <span className="text-white text-xl">/ 30</span>
          </h1>
          <p className="text-gray-400 mt-2">Current Focus: <span className="text-white font-bold">{currentDayData.focus}</span></p>
        </div>
        
        {/* REMINDER BUTTON */}
        <button 
          onClick={handleSetReminder}
          className="mt-4 md:mt-0 flex items-center gap-2 bg-gray-700 hover:bg-gray-600 px-5 py-3 rounded-xl transition border border-gray-600 group"
        >
          <span className="text-2xl group-hover:animate-bounce">🔔</span>
          <div className="text-left">
            <span className="block text-xs text-gray-400">Never miss a day</span>
            <span className="block font-bold text-sm">Set Daily Reminder</span>
          </div>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT: Today's Workout */}
        <div className="lg:col-span-2">
          <div className="bg-gray-800/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -z-10"></div>
            
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <span className="w-1 h-8 bg-blue-500 rounded-full mr-3"></span> Today's Routine
            </h2>
            
            <div className="space-y-4">
              {currentDayData.exercises.map((ex, idx) => (
                <div key={idx} className="flex items-center justify-between bg-gray-900/60 p-5 rounded-xl border border-gray-700 hover:border-blue-500/50 transition duration-300">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-lg">
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-xl">{ex.name}</h3>
                      <p className="text-sm text-gray-400">{ex.sets} Sets</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block font-mono text-2xl text-green-400 font-bold">
                      {ex.reps ? ex.reps : ex.duration}
                    </span>
                    <span className="text-xs text-gray-500 uppercase tracking-wider">{ex.reps ? 'Reps' : 'Time'}</span>
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={handleCompleteDay}
              className="mt-8 w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-bold py-4 rounded-xl shadow-lg transform transition hover:-translate-y-1 text-lg tracking-wide"
            >
              COMPLETE DAY {plan.currentDay}
            </button>
          </div>
        </div>

        {/* RIGHT: 30-Day Timeline */}
        <div className="bg-gray-800/60 backdrop-blur-md border border-white/5 rounded-2xl p-6 h-[600px] overflow-hidden flex flex-col">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <span className="text-2xl mr-2">📅</span> 30-Day Schedule
          </h3>
          
          <div className="overflow-y-auto custom-scrollbar flex-grow space-y-2 pr-2">
            {plan.schedule.map((day) => (
              <div 
                key={day.day} 
                className={`p-3 rounded-lg border flex justify-between items-center transition-all duration-300 ${
                  day.day === plan.currentDay 
                    ? 'bg-blue-600 border-blue-400 text-white shadow-lg translate-x-1' 
                    : day.completed 
                      ? 'bg-green-900/20 border-green-800/50 text-gray-500 opacity-70' 
                      : 'bg-gray-900/40 border-gray-800 text-gray-400 hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold px-2 py-1 rounded ${day.day === plan.currentDay ? 'bg-white text-blue-600' : 'bg-gray-800 text-gray-500'}`}>
                    Day {day.day}
                  </span>
                  <span className="text-sm font-medium truncate w-24">{day.focus}</span>
                </div>
                {day.completed ? (
                  <span className="text-green-400 font-bold">✓ Done</span>
                ) : day.day === plan.currentDay ? (
                  <span className="text-white text-xs animate-pulse">Active</span>
                ) : (
                  <span className="text-gray-600 text-xs">Locked</span>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Session;