const request = require('supertest');
const mongoose = require('mongoose');
const { connect, clear, close } = require('./mongoMemory');

// TODO: update paths
const { app } = require('../app');
const User = require('../users.models');

describe('Auth routes', () => {
  beforeAll(async () => { await connect(); });
  afterEach(async () => { await clear(); });
  afterAll(async () => { await close(); });

  test('POST /api/auth/signup creates user and returns token', async () => {
    const res = await request(app)
      .post('/api/auth/signup') // TODO: match your route
      .send({ name: 'Bob', email: 'bob@example.com', password: 'Str0ngPass!' });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('user');
    expect(res.body).toHaveProperty('token');

    const inDb = await User.findOne({ email: 'bob@example.com' });
    expect(inDb).not.toBeNull();
  });

  test('rejects weak password / missing fields', async () => {
    const res = await request(app)
      .post('/api/auth/signup')
      .send({ email: 'eve@example.com' });

    expect(res.status).toBeGreaterThanOrEqual(400);
  });

  test('rejects duplicate email', async () => {
    await request(app)
      .post('/api/auth/signup')
      .send({ name: 'Eve', email: 'dup@example.com', password: 'Str0ngPass!' })
      .expect(201);

    const res = await request(app)
      .post('/api/auth/signup')
      .send({ name: 'Eve2', email: 'dup@example.com', password: 'Str0ngPass!' });

    expect(res.status).toBeGreaterThanOrEqual(400);
  });
});