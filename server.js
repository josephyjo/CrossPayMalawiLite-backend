// backend/server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// In-memory seed users
let users = [
  { id: 1, name: 'Alice', phone: '123456789', balance: 100 },
  { id: 2, name: 'Bob', phone: '987654321', balance: 50 },
  { id: 3, name: 'Charlie', phone: '555555555', balance: 75 },
];

// Users route
app.get('/users', (req, res) => {
  res.json(users);
});

// Transactions route
app.post('/transactions', (req, res) => {
  const { sender, receiver, amount } = req.body;

  const senderUser = users.find(u => u.name === sender);
  const receiverUser = users.find(u => u.name === receiver);

  if (senderUser && receiverUser) {
    senderUser.balance -= amount;
    receiverUser.balance += amount;
    res.json({ id: Date.now(), sender, receiver, amount });
  } else {
    res.status(400).json({ error: 'Invalid sender or receiver' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
