const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'expenses.json');

function readAll() {
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function writeAll(expenses) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(expenses, null, 2) + '\n', 'utf8');
}

function list() {
  return readAll();
}

function getById(id) {
  return readAll().find((e) => e.id === id) || null;
}

function create(expense) {
  const all = readAll();
  const id = `e-${String(all.length + 1).padStart(3, '0')}`;
  const record = { id, ...expense };
  all.push(record);
  writeAll(all);
  return record;
}

module.exports = { list, getById, create };
