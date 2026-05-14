const express = require('express');
const store = require('../store/expenseStore');

const router = express.Router();

router.get('/', (req, res) => {
  const all = store.list();
  const byCategory = {};
  let total = 0;
  for (const e of all) {
    total += e.amount;
    byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
  }
  res.json({ count: all.length, total, byCategory });
});

module.exports = router;
