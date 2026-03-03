// backend/routes/transactions.js
const express = require('express');
const router = express.Router();
const db = require('../database');

// Record a transaction
router.post('/', (req, res) => {
  const { sender, receiver, amount } = req.body;

  db.run(
    'INSERT INTO transactions (sender, receiver, amount) VALUES (?, ?, ?)',
    [sender, receiver, amount],
    function (err) {
      if (err) {
        return res.status(400).json({ error: err.message });
      }
      res.json({ id: this.lastID, sender, receiver, amount });
    }
  );
});

// Get all transactions
router.get('/', (req, res) => {
  db.all('SELECT * FROM transactions', [], (err, rows) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    res.json(rows);
  });
});

module.exports = router;
