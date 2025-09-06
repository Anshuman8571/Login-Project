const mongoose = require('mongoose');
const { connect, clear, close } = require('./mongoMemory');

// TODO: adjust path if different
const User = require('../users.models');

describe('User model', () => {
  beforeAll(async () => { await connect(); });
  afterEach(async () => { await clear(); });
  afterAll(async () => { await close(); });

  test('creates a user with valid fields', async () => {
    const u = await User.create({
      name: 'Alice',
      email: 'alice@example.com',
      password: 'StrongPassw0rd!'
    });
    expect(u._id).toBeDefined();
    expect(u.email).toBe('alice@example.com');
  });

  test('rejects invalid email', async () => {
    await expect(User.create({
      name: 'Bad',
      email: 'not-an-email',
      password: 'StrongPassw0rd!'
    })).rejects.toThrow();
  });

  test('enforces unique email (if schema has unique index)', async () => {
    await User.create({ name: 'A', email: 'dup@ex.com', password: 'xYz!23456' });
    await expect(User.create({ name: 'B', email: 'dup@ex.com', password: 'xYz!23456' }))
      .rejects.toThrow();
  });
});