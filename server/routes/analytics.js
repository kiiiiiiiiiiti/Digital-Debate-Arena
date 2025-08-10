const express = require('express');
const router = express.Router();

router.get('/user-stats', (req, res) => {
  res.json({ message: 'Get user analytics endpoint' });
});

module.exports = router;

