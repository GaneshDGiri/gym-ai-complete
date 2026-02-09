require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Initialize Express
const app = express();

// 1. Connect to Database
connectDB();

// 2. Middleware
// Enable CORS for all origins to prevent "Login Failed" connection errors
app.use(cors({
    origin: '*', 
    credentials: true
}));

// Increase JSON limit to 10mb to support Base64 profile images
app.use(express.json({ limit: '10mb' }));

// Request Logger for debugging connection issues
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} request to ${req.url}`);
    next();
});

// 3. Routes
// Ensure these paths match your frontend api.js calls
app.use('/api/auth', require('./routes/auth')); 
app.use('/api/workouts', require('./routes/workout')); 

// 4. Health Check
app.get('/', (req, res) => {
    res.send(`✅ Gym AI Backend is active on port ${process.env.PORT || 5000}`);
});

// 5. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 SERVER RUNNING on: http://localhost:${PORT}`);
    console.log(`   - Use this URL in your frontend api.js`);
});