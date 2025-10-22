const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const { addUser, findByUsername } = require('./models/userModel');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body || {};
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'username, email e password são obrigatórios.' });
    }
    const existing = findByUsername(username);
    if (existing) {
      return res.status(400).json({ error: 'Usuário já existe.' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = addUser({ username, email, passwordHash });
    return res.status(201).json({ message: 'Usuário cadastrado com sucesso!', user: { id: newUser.id, username: newUser.username, email: newUser.email } });
  } catch (err) {
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
});

app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));

module.exports = app;
