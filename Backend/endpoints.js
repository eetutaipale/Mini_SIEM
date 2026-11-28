const express = require('express');
const endpoints = express.Router();
const { requireAuth, login } = require('./Auth');
const queries = require('./querries');

endpoints.post('/login', async (req, res) => {
  const result = await login(req.body.email, req.body.password);

  if (!result) return res.status(401).json({ error: 'Invalid email or password' });
  res.json(result); 
});

endpoints.get('/events', requireAuth, async (req, res) => {
  res.json(await queries.events.findAll(req.customerId));
});


endpoints.get('/events/:id', requireAuth, async (req, res) => {
  const event = await queries.events.findById(req.customerId, req.params.id);
  if (!event) return res.status(404).json({ error: 'Event not found' });
  res.json(event);
});
module.exports = endpoints;