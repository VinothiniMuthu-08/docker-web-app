const { test, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('../src/server');

let server;
let baseUrl;

before(async () => {
    server = app.listen(0, '127.0.0.1');

    await new Promise(resolve => server.once('listening', resolve));

    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => {
    server.close();
});

test('Home page should return success', async () => {
    const response = await fetch(baseUrl);

    assert.strictEqual(response.status, 200);

    const text = await response.text();

    assert.strictEqual(text, 'Docker Web Application is Running!');
});

test('Health endpoint should return Healthy', async () => {
    const response = await fetch(`${baseUrl}/health`);

    assert.strictEqual(response.status, 200);

    const text = await response.text();

    assert.strictEqual(text, 'Healthy');
});