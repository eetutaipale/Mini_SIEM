// seed.js -- fills the database with sample data for three customers.
// Run once with:  node seed.js
const pool = require('./Db_connection');
const bcrypt = require('bcrypt');

// three test customers (all use the same password for easy testing)
const customers = [
  { email: 'alice@acme.test',    name: 'Acme',    password: 'password123' },
  { email: 'bob@globex.test',    name: 'Globex',  password: 'password123' },
  { email: 'carol@initech.test', name: 'Initech', password: 'password123' },
];

// helpers for random fake data
function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randomIp() { return `${rand(1,223)}.${rand(0,255)}.${rand(0,255)}.${rand(1,254)}`; }

async function seed() {
  for (const c of customers) {
    // add the customer, storing a hashed password (never the plain one)
    const hash = await bcrypt.hash(c.password, 10);
    const result = await pool.query(
      'INSERT INTO customers (email, password_hash, name) VALUES ($1, $2, $3) RETURNING id',
      [c.email, hash, c.name]
    );
    const id = result.rows[0].id;

    // give them the three detection rules
    await pool.query(
      `INSERT INTO rules (customer_id, name, threshold, window_seconds, severity)
       VALUES ($1,'brute_force',10,60,'high'),
              ($1,'path_scan',15,60,'medium'),
              ($1,'request_flood',100,10,'medium')`,
      [id]
    );

    // add some normal background traffic
    for (let i = 0; i < 20; i++) {
      await pool.query(
        `INSERT INTO events (customer_id, source_ip, path, method, status_code, event_type, occurred_at)
         VALUES ($1, $2, '/home', 'GET', 200, 'normal', NOW())`,
        [id, randomIp()]
      );
    }

    // add a brute-force burst: one IP failing the login many times
    const attacker = randomIp();
    for (let i = 0; i < 15; i++) {
      await pool.query(
        `INSERT INTO events (customer_id, source_ip, path, method, status_code, event_type, occurred_at)
         VALUES ($1, $2, '/login', 'POST', 401, 'login_failed', NOW())`,
        [id, attacker]
      );
    }
    // find this customer's brute_force rule so the alert can point to it
    const rule = await pool.query(
      "SELECT id FROM rules WHERE customer_id = $1 AND name = 'brute_force'",
      [id]
    );

    // add one alert for that attack
    await pool.query(
      `INSERT INTO alerts (customer_id, rule_id, source_ip, severity, status, summary, first_seen, last_seen)
       VALUES ($1, $2, $3, 'high', 'open', 'Repeated failed logins from one address', NOW(), NOW())`,
      [id, rule.rows[0].id, attacker]
    );

    console.log(`Added ${c.name}`);
  }

  console.log('Done. Log in with any email above, password: password123');
  pool.end(); // close the connection so the script stops
}

seed();