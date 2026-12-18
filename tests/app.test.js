const request = require('supertest');
const app = require('../src/app');

describe('API', () => {
  test('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('GET /add returns sum', async () => {
    const res = await request(app).get('/add?a=2&b=3');
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(5);
  });

  test('GET /add with invalid input returns 400', async () => {
    const res = await request(app).get('/add?a=x&b=3');
    expect(res.statusCode).toBe(400);
  });
});