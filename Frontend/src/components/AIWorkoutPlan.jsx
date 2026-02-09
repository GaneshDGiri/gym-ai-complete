import React, { useState } from 'react';
import { workoutPlan } from '../utils/workoutData';
import { useNavigate } from 'react-router-dom';
import { Lock, CheckCircle, Play, Calendar, Trophy, Dumbbell } from 'lucide-react';

const AIWorkoutPlan = () => {
  const navigate = useNavigate();
  const [currentDay] = useState(1); // Progress tracking
  const [selectedDay, setSelectedDay] = useState(null);

  // Link to the Camera Session with all required exercise data
  const handleStartExercise = (exercise) => {
    navigate('/workout', { 
        state: { 
            day: selectedDay.day, // Passes current day for backend update
            exerciseId: exercise.id, 
            targetReps: exercise.reps, 
            targetSets: exercise.sets 
        } 
    });
  };

  return (
    <div className="min-h-screen bg-gym-dark p-6 md:p-12 pb-32">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center animate-fade-in">
            <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                <Trophy className="text-yellow-500 w-10 h-10" /> 30-Day Plan
            </h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {workoutPlan.map((day) => {
                const isLocked = day.day > currentDay;
                const isToday = day.day === currentDay;
                return (
                    <div key={day.day} onClick={() => !isLocked && setSelectedDay(day)}
                        className={`relative aspect-square rounded-2xl border transition-all cursor-pointer ${
                            isToday ? 'bg-blue-600 border-blue-400 scale-105 z-10' : 'bg-gym-card border-white/5 opacity-50'
                        }`}>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                            <span className="text-4xl font-black text-white">{day.day}</span>
                            <div className="mt-4">
                                {isLocked ? <Lock className="text-gray-600" /> : <Play className="text-white animate-pulse" />}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
      </div>

      {/* Modal for Exercise Selection */}
      {selectedDay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedDay(null)}>
            <div className="bg-gym-card w-full max-w-lg rounded-3xl border border-white/10 overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="bg-gradient-to-r from-blue-900 to-slate-900 p-6 border-b border-white/10">
                    <h2 className="text-2xl font-bold text-white">Day {selectedDay.day}: {selectedDay.title}</h2>
                </div>
                <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                    {selectedDay.exercises.map((ex, idx) => (
                        <div key={idx} className="bg-black/20 rounded-xl p-4 flex justify-between items-center border border-white/5">
                            <div>
                                <h3 className="text-white font-semibold">{ex.name}</h3>
                                <p className="text-sm text-gym-accent font-bold">{ex.sets} Sets × {ex.reps} Reps</p>
                            </div>
                            <button onClick={() => handleStartExercise(ex)} className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                                Start AI
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default AIWorkoutPlan;