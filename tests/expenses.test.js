const request = require('supertest');
const app = require('../src/app');

describe('ledgerline', () => {
  test('GET / returns status ok', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /expenses returns a list', async () => {
    const res = await request(app).get('/expenses');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty('id');
    expect(res.body[0]).toHaveProperty('amount');
    expect(res.body[0]).toHaveProperty('category');
  });

  test('GET /expenses/:id returns a single expense', async () => {
    const res = await request(app).get('/expenses/e-001');
    expect(res.status).toBe(200);
    expect(res.body.id).toBe('e-001');
  });

  test('GET /expenses/:id 404s for unknown id', async () => {
    const res = await request(app).get('/expenses/does-not-exist');
    expect(res.status).toBe(404);
  });

  test('GET /summary returns totals and breakdown', async () => {
    const res = await request(app).get('/summary');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('count');
    expect(res.body).toHaveProperty('total');
    expect(res.body).toHaveProperty('byCategory');
  });
});
