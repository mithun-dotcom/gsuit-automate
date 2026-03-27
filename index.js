require('dotenv').config();
const express = require('express');
const cors = require('cors');
const automationRoutes = require('./routeAutomation');
const instantlyRoutes = require('./routeInstantly');

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api', automationRoutes);
app.use('/api', instantlyRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`GWS Automation backend running on port ${PORT}`));
