const pool = require('./Db_connection');
const Guerries = {
  events: {
    findAll: (customerId) =>
      pool.query('SELECT * FROM events WHERE customer_id = $1 ORDER BY id DESC', [customerId])
        .then(r => r.rows),
    findById: (customerId, id) =>
      pool.query('SELECT * FROM events WHERE customer_id = $1 AND id = $2', [customerId, id])
        .then(r => r.rows[0]),
  },

  rules: {
    findAll: (customerId) =>
      pool.query('SELECT * FROM rules WHERE customer_id = $1', [customerId]).then(r => r.rows),
    setEnabled: (customerId, id, enabled) =>
      pool.query('UPDATE rules SET enabled = $3 WHERE customer_id = $1 AND id = $2',
        [customerId, id, enabled]),
  },
  customers: {
    findByEmail: (email) =>
      pool.query('SELECT * FROM customers WHERE email = $1', [email])
        .then(r => r.rows[0]),
    create: (email, passwordHash, name) =>
      pool.query('INSERT INTO customers (email, password_hash, name) VALUES ($1, $2, $3) RETURNING id',
        [email, passwordHash, name]).then(r => r.rows[0]),
  },
  alerts: {
    findAll: (customerId) =>
      pool.query('SELECT * FROM alerts WHERE customer_id = $1', [customerId]).then(r => r.rows),
    updateStatus: (customerId, id, status) =>
      pool.query('UPDATE alerts SET status = $3 WHERE customer_id = $1 AND id = $2',
        [customerId, id, status]),
  },

  blocklist: {
    findAll: (customerId) =>
      pool.query('SELECT * FROM blocklist WHERE customer_id = $1', [customerId]).then(r => r.rows),
    add: (customerId, ip) =>
      pool.query('INSERT INTO blocklist (customer_id, ip_address) VALUES ($1, $2)', [customerId, ip]),
    remove: (customerId, id) =>
      pool.query('DELETE FROM blocklist WHERE customer_id = $1 AND id = $2', [customerId, id]),
  },
};
  


module.exports =  Guerries;