const express = require('express');
const endpoints = express.Router();
const { requireAuth, login, register } = require('./Auth');
const queries = require('./querries');

endpoints.post('/login', async (req, res) => {
  const result = await login(req.body.email, req.body.password);

  if (!result) return res.status(401).json({ error: 'Invalid email or password' });
  res.json(result); 
});
endpoints.post('/register', async (req, res) => {
  const result = await register(req.body.email, req.body.password, req.body.name);
  if (!result) return res.status(400).json({ error: 'Email already in use' });
  res.status(201).json(result);
});

endpoints.get('/events', requireAuth, async (req, res) => {
  res.json(await queries.events.findAll(req.customerId));
});


endpoints.get('/events/:id', requireAuth, async (req, res) => {
  const event = await queries.events.findById(req.customerId, req.params.id);
  if (!event) return res.status(404).json({ error: 'Event not found' });
  res.json(event);
});
endpoints.get('/rules', requireAuth, async (req, res) => {
  res.json(await queries.rules.findAll(req.customerId));
});

endpoints.get('/alerts', requireAuth, async (req, res) => {
  res.json(await queries.alerts.findAll(req.customerId));
});

endpoints.get('/blocklist', requireAuth, async (req, res) => {
  res.json(await queries.blocklist.findAll(req.customerId));
});
endpoints.patch('/rules/:id', requireAuth, async (req, res) => {
  await queries.rules.setEnabled(req.customerId, req.params.id, req.body.enabled);
  res.json({ message: 'Rule updated' });
});

endpoints.patch('/alerts/:id', requireAuth, async (req, res) => {
  await queries.alerts.updateStatus(req.customerId, req.params.id, req.body.status);
  res.json({ message: 'Alert updated' });
});

endpoints.post('/blocklist', requireAuth, async (req, res) => {
  await queries.blocklist.add(req.customerId, req.body.ip_address);
  res.json({ message: 'IP blocked' });
});

endpoints.delete('/blocklist/:id', requireAuth, async (req, res) => {
  await queries.blocklist.remove(req.customerId, req.params.id);
  res.json({ message: 'IP unblocked' });
});

module.exports = endpoints;