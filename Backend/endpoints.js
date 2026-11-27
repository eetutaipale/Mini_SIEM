const endpoints = express.Router();

endpoints.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);

  // login() returns null when the email or password is wrong.
  if (!result) return res.status(401).json({ error: 'Invalid email or password' });

  res.json(result); // { token, name }
});

module.exports = endpoints;