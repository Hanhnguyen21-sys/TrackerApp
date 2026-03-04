require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('../config/mongoose');
const config = require('../config/config');

const authRoutes = require('../routes/auth.routes');
const projectRoutes = require('../routes/projects.routes');
const adminRoutes = require('../routes/admin.routes');

// Register models
require('../models/User');
require('../models/Group');
require('../models/Project');
require('../models/Ticket');

const app = express();
const PORT = config.port;

connectDB();

app.use(express.json());
app.use(cors({ origin: config.corsOrigin, credentials: true }));

app.get('/', (req, res) => res.json({ message: 'TrackerApp API' }));

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/admin', adminRoutes);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));