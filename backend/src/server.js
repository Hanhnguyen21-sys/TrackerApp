import express from 'express';
import cors from 'cors';
import config from './config/config.js';

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;


// Middleware
app.use(express.json());

// Enable CORS - allows frontend to communicate with backend
app.use(cors({
    origin: config.corsOrigin,
    credentials: true,
  }));
// Sample route
app.get('/', (req, res) => {
    res.send('Hello, TrackerApp!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});