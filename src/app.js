const express = require('express');

const expensesRouter = require('./routes/expenses');
const summaryRouter = require('./routes/summary');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ name: 'ledgerline', status: 'ok' });
});

app.use('/expenses', expensesRouter);
app.use('/summary', summaryRouter);

module.exports = app;
