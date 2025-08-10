const express = require('express');
const router = express.Router();

router.get('/profile', (req, res) => {
  res.json({ message: 'Get user profile endpoint' });
});

router.put('/profile', (req, res) => {
  res.json({ message: 'Update user profile endpoint' });
});

module.exports = router;
