const express = require('express');
require('dotenv').config();

const endpoints = require('./endpoints');

const app = express();
app.use(express.json()); 
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', process.env.FRONTEND_URL || 'http://localhost:4200');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
app.use('/api', endpoints);     

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`running on ${port}`));

module.exports = app;