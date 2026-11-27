const bcrypt = require('bcrypt');
const querries = require('querries');
const { createToken } = require('Auth');

const authService = {
  async login(email, password) {
    const customer = await querries.customers.findByEmail(email);
    if (!customer) return null;

    const ok = await bcrypt.compare(password, customer.password_hash);
    if (!ok) return null;

    return { token: createToken(customer.id), name: customer.name };
  },
};

module.exports = authService;