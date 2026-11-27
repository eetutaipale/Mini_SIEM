const express = require('express');
require('dotenv').config();

const endpoints = require('./endpoints');

const app = express();
app.use(express.json()); 
app.use('/test', endpoints);     

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`running on ${port}`));