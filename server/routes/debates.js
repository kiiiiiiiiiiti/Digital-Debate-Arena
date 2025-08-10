const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Get debates list endpoint' });
});

router.post('/', (req, res) => {
  res.json({ message: 'Create debate endpoint' });
});

router.get('/:id', (req, res) => {
  res.json({ message: 'Get debate details endpoint' });
});

module.exports = router;
