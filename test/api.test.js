const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

let server;
let baseUrl;

test.before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });

  baseUrl = `http://localhost:${server.address().port}`;
});

test.after(() => server.close());

test('GET /api/health returns UP', async () => {
  const res = await fetch(`${baseUrl}/api/health`);

  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'UP' });
});

test('GET /api/bill returns the total', async () => {
  const res = await fetch(`${baseUrl}/api/bill?price=80&quantity=3`);

  assert.strictEqual(res.status, 200);
  assert.strictEqual((await res.json()).total, 252);
});

test('GET /api/bill rejects bad input', async () => {
  const res = await fetch(`${baseUrl}/api/bill?price=abc&quantity=1`);

  assert.strictEqual(res.status, 400);
});