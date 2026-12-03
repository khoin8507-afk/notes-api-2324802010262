
const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('../src/app');

test('GET / tra ve thong tin may chu', async () => {
  const res = await request(app).get('/');

  assert.strictEqual(res.status, 200);
  assert.ok(res.body.message);
});

test('GET /notes khong co token bi tu choi', async () => {
  const res = await request(app).get('/notes');

  assert.strictEqual(res.status, 401);
});

test('Dang nhap voi du lieu sai kieu bi tu choi', async () => {
  const res = await request(app)
    .post('/auth/login')
    .send({
      email: { $gt: '' },
      password: 'x'
    });

  assert.strictEqual(res.status, 401);
});

test('Phan hoi co header bao mat cua Helmet', async () => {
  const res = await request(app).get('/');

  assert.ok(
    res.headers['x-content-type-options']
  );
});
