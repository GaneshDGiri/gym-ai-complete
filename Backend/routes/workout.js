const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const Workout = require('../models/Workout');

router.get('/active', auth, async (req, res) => {
  try {
    const workout = await Workout.findOne({ user: req.user.id, isCompleted: false });
    if (!workout) return res.status(404).json({ msg: "No active plan" });
    res.json(workout);
  } catch (err) { res.status(500).send('Server Error'); }
});

router.put('/track-reps', auth, async (req, res) => {
  const { day, exerciseId, repsDetected, accuracy } = req.body;
  try {
    const workout = await Workout.findOne({ user: req.user.id, isCompleted: false });
    const dayData = workout.schedule.find(d => d.day === day);
    const ex = dayData.exercises.find(e => e.id === exerciseId);
    
    if (ex) {
      ex.completedReps = repsDetected;
      ex.formAccuracy = accuracy;
      ex.completed = true;
    }
    await workout.save();
    res.json(workout);
  } catch (err) { res.status(500).send('Server Error'); }
});

module.exports = router;