import React, { useRef, useEffect, useState } from 'react';
import { Pose } from '@mediapipe/pose';
import * as cam from '@mediapipe/camera_utils';
import { useLocation, useNavigate } from 'react-router-dom';
import { exerciseSettings } from '../utils/exerciseLogic';
import api from '../api';

const WorkoutSession = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // --- FIX START: Redirect if no state is provided ---
  useEffect(() => {
    if (!state || !state.exerciseId) {
      // If user came here directly without choosing an exercise, go back to plan
      navigate('/plan');
    }
  }, [state, navigate]);

  // Prevent crashing by returning null while redirecting
  if (!state || !state.exerciseId) {
    return <div className="text-white text-center mt-20">Loading exercise...</div>;
  }
  // --- FIX END ---

  const settings = exerciseSettings[state.exerciseId];
  
  // Safety check: If the exercise ID exists but isn't in our settings dictionary
  if (!settings) {
     return (
        <div className="text-white text-center mt-20">
            <h2 className="text-xl text-red-500">Error: Exercise "{state.exerciseId}" not found.</h2>
            <button onClick={() => navigate('/plan')} className="mt-4 bg-blue-600 px-4 py-2 rounded">Go Back</button>
        </div>
     );
  }

  const [reps, setReps] = useState(0);
  const [stage, setStage] = useState('down');
  const [feedback, setFeedback] = useState("Position yourself...");

  const onResults = (results) => {
    if (!results.poseLandmarks || !canvasRef.current) return;
    
    const canvasCtx = canvasRef.current.getContext('2d');
    const { width, height } = canvasRef.current;
    
    // Clear and draw
    canvasCtx.clearRect(0, 0, width, height);
    canvasCtx.drawImage(results.image, 0, 0, width, height);

    const angle = settings.getAngle(results.poseLandmarks);

    // Detect Reps & Correctness
    if (settings.isDown(angle)) {
      if (stage === 'up') {
        setReps(r => r + 1);
        setFeedback("Great Form!");
      }
      setStage('down');
    } else if (settings.isUp(angle)) {
      setStage('up');
    }
  };

  useEffect(() => {
    const pose = new Pose({ locateFile: (f) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${f}` });
    pose.setOptions({
        modelComplexity: 1,
        smoothLandmarks: true,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
    });
    
    pose.onResults(onResults);
    
    if (videoRef.current) {
        const camera = new cam.Camera(videoRef.current, { 
            onFrame: async () => {
                if(videoRef.current) await pose.send({image: videoRef.current});
            }, 
            width: 640, 
            height: 480 
        });
        camera.start();
    }
  }, []);

  const finishSet = async () => {
    try {
        // Optional: Wrap in try/catch in case backend is down
        await api.put('/workouts/track-reps', {
            day: state.day,
            exerciseId: state.exerciseId,
            repsDetected: reps,
            accuracy: 100 
        });
    } catch (err) {
        console.error("Could not save reps:", err);
    }
    navigate('/dashboard');
  };

  return (
    <div className="bg-gym-dark min-h-screen p-8 text-white text-center pt-24">
      <h1 className="text-3xl font-black mb-4">{settings.name}: {reps} / {state.targetReps}</h1>
      <div className="relative inline-block border-4 border-gym-blue rounded-3xl overflow-hidden shadow-2xl">
        <video ref={videoRef} className="hidden" />
        <canvas ref={canvasRef} width="640" height="480" className="bg-black" />
        <div className="absolute bottom-5 left-5 bg-black/70 p-4 rounded-xl backdrop-blur-md border border-white/10">
            <p className="font-bold text-gym-accent">{feedback}</p>
        </div>
      </div>
      <button onClick={finishSet} className="block mx-auto mt-8 px-12 py-4 bg-gym-accent hover:bg-emerald-400 text-gym-dark rounded-xl font-bold transition shadow-lg shadow-emerald-500/20">
        FINISH SESSION
      </button>
    </div>
  );
};

export default WorkoutSession;