// backend/routes/users.js
const express = require('express');
const router = express.Router();
const db = require('../database');

// Add a new user
router.post('/', (req, res) => {
  const { name, phone } = req.body;
  db.run(
    'INSERT INTO users (name, phone) VALUES (?, ?)',
    [name, phone],
    function (err) {
      if (err) {
        return res.status(400).json({ error: err.message });
      }
      res.json({ id: this.lastID, name, phone, balance: 0 });
    }
  );
});

// Get all users
router.get('/', (req, res) => {
  db.all('SELECT * FROM users', [], (err, rows) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    res.json(rows);
  });
});

module.exports = router;
