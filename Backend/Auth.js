const jwt = require('jsonwebtoken');
require('dotenv').config();
const bcrypt = require('bcrypt');
const querries = require('./querries');
const SECRET = process.env.JWT_SECRET;


function createToken(customerId) {
  return jwt.sign({ customerId }, SECRET, { expiresIn: '1d' });
}


  
function requireAuth(req, res, next) {
  const header = req.headers['authorization'] || '';
  try {
    const payload = jwt.verify(header.replace('Bearer ', ''), SECRET);
    req.customerId = payload.customerId;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
}
async function login(email, password) {
  const customer = await querries.customers.findByEmail(email);
  if (!customer) return null;

  const ok = await bcrypt.compare(password, customer.password_hash);
  if (!ok) return null;

  return { token: createToken(customer.id), name: customer.name };
  }
async function register(email, password, name) {
  const existing = await querries.customers.findByEmail(email);
  if (existing) return null;


  const hash = await bcrypt.hash(password, 10);
  const customer = await querries.customers.create(email, hash, name);

  return { token: createToken(customer.id), name: name };
}

module.exports = { createToken, requireAuth, login, register };
