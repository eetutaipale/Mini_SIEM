const bcrypt = require('bcrypt');
const repositories = require('querries');
const { createToken } = require('../auth');

const authService = {
  async login(email, password) {
    const customer = await repositories.customers.findByEmail(email);
    if (!customer) return null;

    const ok = await bcrypt.compare(password, customer.password_hash);
    if (!ok) return null;

    return { token: createToken(customer.id), name: customer.name };
  },
};

module.exports = authService;