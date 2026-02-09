const mongoose = require('mongoose');

const WorkoutSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  goal: { type: String, required: true },
  level: { type: String, required: true },
  currentDay: { type: Number, default: 1 },
  isCompleted: { type: Boolean, default: false },
  schedule: [{
    day: Number,
    focus: String,
    exercises: [{
      id: String, // e.g., 'squat', 'pushup'
      name: String,
      sets: Number,
      reps: Number,
      completedReps: { type: Number, default: 0 },
      formAccuracy: { type: Number, default: 0 },
      completed: { type: Boolean, default: false }
    }],
    completed: { type: Boolean, default: false }
  }]
});

module.exports = mongoose.model('Workout', WorkoutSchema);