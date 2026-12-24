import { test, expect } from 'bun:test';
import { spawn, spawnSync } from 'node:child_process';
import net from 'node:net';
import isRedisOnline from '../.workspace/bun/dist/default/esm/index.js';

// Port 1 on the loopback: nothing listens there, so the connection is refused at once.
// The failure is the answer: false, not a thrown error.
test('answers false when nothing listens on the port', async () => {
  const started = Date.now();
  expect(await isRedisOnline({ host: '127.0.0.1', port: 1 })).toBe(false);
  expect(Date.now() - started).toBeLessThan(5000);
});

// A real Redis, only where redis-server is installed (it is not on a plain CI runner).
const hasRedisServer = spawnSync('redis-server', ['--version']).status === 0;
const PORT = 8792;

const listening = (port) => new Promise((resolve) => {
  const socket = net.connect(port, '127.0.0.1');
  socket.once('connect', () => { socket.destroy(); resolve(true); });
  socket.once('error', () => resolve(false));
});

test.skipIf(!hasRedisServer)('answers true when a Redis server answers PING', async () => {
  const server = spawn('redis-server', ['--port', String(PORT), '--save', '', '--appendonly', 'no'], { stdio: 'ignore' });
  try {
    const until = Date.now() + 10000;
    while (!(await listening(PORT)) && Date.now() < until) await Bun.sleep(50);
    expect(await isRedisOnline({ host: '127.0.0.1', port: PORT })).toBe(true);
    expect(await isRedisOnline({ port: String(PORT) })).toBe(true);
  } finally {
    server.kill();
  }
}, 20000);
