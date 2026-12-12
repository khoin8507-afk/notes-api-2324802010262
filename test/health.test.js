const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const mongoose = require('mongoose');

const app = require('../src/app');

test('GET /health returns 503 when database is disconnected',
  async () => {
    assert.equal(mongoose.connection.readyState, 0);

    const res = await request(app).get('/health');

    assert.equal(res.status, 503);
    assert.equal(res.body.status, 'degraded');
    assert.equal(res.body.db, 'down');
    assert.equal(typeof res.body.uptimeSec, 'number');
    assert.equal(typeof res.body.version, 'string');
  }
);

test('GET / remains available when database is disconnected',
  async () => {
    const res = await request(app).get('/');

    assert.equal(res.status, 200);
    assert.ok(res.body.message);
  }
);
