const express = require('express');
const store = require('../store/expenseStore');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(store.list());
});

router.get('/:id', (req, res) => {
  const found = store.getById(req.params.id);
  if (!found) {
    res.status(404).json({ error: 'not found' });
    return;
  }
  res.json(found);
});

router.post('/', (req, res) => {
  const { amount, category, date, note } = req.body || {};
  const created = store.create({ amount, category, date, note: note || '' });
  res.status(201).json(created);
});

module.exports = router;
