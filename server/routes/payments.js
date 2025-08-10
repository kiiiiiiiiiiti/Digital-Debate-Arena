const express = require('express');
const router = express.Router();

router.post('/create-checkout-session', (req, res) => {
  res.json({ message: 'Create checkout session endpoint' });
});

module.exports = router;

