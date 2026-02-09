// src/utils/workoutData.js

export const workoutPlan = [
  // --- WEEK 1: FOUNDATION ---
  {
    day: 1,
    title: "Full Body Ignition",
    focus: "Endurance",
    exercises: [
      { id: 'squat', name: 'Squats', sets: 3, reps: 12 },
      { id: 'pushup', name: 'Push Ups', sets: 3, reps: 10 },
      { id: 'high_knees_left', name: 'High Knees', sets: 3, reps: 20 }
    ]
  },
  {
    day: 2,
    title: "Arm Blaster",
    focus: "Strength",
    exercises: [
      { id: 'bicep_curl_right', name: 'Right Bicep Curls', sets: 3, reps: 12 },
      { id: 'bicep_curl_left', name: 'Left Bicep Curls', sets: 3, reps: 12 },
      { id: 'shoulder_press_right', name: 'Right Shoulder Press', sets: 3, reps: 10 },
      { id: 'shoulder_press_left', name: 'Left Shoulder Press', sets: 3, reps: 10 }
    ]
  },
  {
    day: 3,
    title: "Leg Day Essentials",
    focus: "Lower Body",
    exercises: [
      { id: 'lunge_left', name: 'Left Lunges', sets: 3, reps: 10 },
      { id: 'lunge_right', name: 'Right Lunges', sets: 3, reps: 10 },
      { id: 'squat', name: 'Sumo Squats', sets: 4, reps: 15 }
    ]
  },
  {
    day: 4,
    title: "Active Recovery",
    focus: "Mobility",
    exercises: [
      { id: 'lateral_raise_left', name: 'Left Lateral Raises', sets: 2, reps: 15 },
      { id: 'lateral_raise_right', name: 'Right Lateral Raises', sets: 2, reps: 15 }
    ]
  },
  {
    day: 5,
    title: "Core & Power",
    focus: "HIIT",
    exercises: [
      { id: 'high_knees_left', name: 'High Knees (Speed)', sets: 4, reps: 30 },
      { id: 'pushup', name: 'Power Push Ups', sets: 4, reps: 12 }
    ]
  },
  {
    day: 6,
    title: "Upper Body Sculpt",
    focus: "Hypertrophy",
    exercises: [
      { id: 'shoulder_press_right', name: 'R. Shoulder Press', sets: 4, reps: 12 },
      { id: 'shoulder_press_left', name: 'L. Shoulder Press', sets: 4, reps: 12 },
      { id: 'bicep_curl_right', name: 'R. Hammer Curls', sets: 3, reps: 15 },
      { id: 'bicep_curl_left', name: 'L. Hammer Curls', sets: 3, reps: 15 }
    ]
  },
  {
    day: 7,
    title: "Rest Day",
    focus: "Recovery",
    exercises: [] // Rest day
  },
  
  // --- WEEK 2: INTENSITY ---
  {
    day: 8,
    title: "Leg Day II",
    focus: "Strength",
    exercises: [
        { id: 'squat', name: 'Squats', sets: 4, reps: 20 },
        { id: 'lunge_left', name: 'Left Lunges', sets: 3, reps: 15 },
        { id: 'lunge_right', name: 'Right Lunges', sets: 3, reps: 15 }
    ]
  },
  // ... (You can expand this pattern to 30 days)
  {
      day: 30,
      title: "The Final Challenge",
      focus: "Max Effort",
      exercises: [
          { id: 'pushup', name: 'Max Pushups', sets: 5, reps: 20 },
          { id: 'squat', name: 'Max Squats', sets: 5, reps: 50 },
          { id: 'high_knees_left', name: 'Cardio Burn', sets: 1, reps: 100 }
      ]
  }
];