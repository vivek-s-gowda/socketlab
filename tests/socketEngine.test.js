// day-14-socketlab/tests/socketEngine.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatMessage,
  getMessageSize,
  WS_CLOSE_CODES,
  exportToBrowserWs,
  exportToNodeWs,
  exportToSocketIo
} from '../src/socketEngine.js';

test('formatMessage pretty prints valid JSON strings and leaves raw text intact', () => {
  const jsonStr = '{"action":"ping","count":1}';
  const formatted = formatMessage(jsonStr);
  assert.match(formatted, /"action": "ping"/);
  assert.match(formatted, /"count": 1/);

  const rawText = 'PING-HEARTBEAT';
  assert.strictEqual(formatMessage(rawText), 'PING-HEARTBEAT');
});

test('getMessageSize computes exact UTF-8 byte lengths', () => {
  assert.strictEqual(getMessageSize('hello'), 5);
  assert.strictEqual(getMessageSize(''), 0);
  assert.ok(getMessageSize({ test: true }) > 0);
});

test('WS_CLOSE_CODES dictionary contains standard RFC 6455 codes', () => {
  assert.ok(WS_CLOSE_CODES[1000].includes('Normal'));
  assert.ok(WS_CLOSE_CODES[1006].includes('Abnormal'));
  assert.ok(WS_CLOSE_CODES[1011].includes('Internal'));
});

test('exportToBrowserWs generates standard browser WebSocket client', () => {
  const code = exportToBrowserWs('wss://api.example.com/stream');
  assert.match(code, /new WebSocket\('wss:\/\/api\.example\.com\/stream'\)/);
  assert.match(code, /socket\.addEventListener\('open'/);
  assert.match(code, /socket\.addEventListener\('message'/);
});

test('exportToNodeWs generates Node.js ws client code', () => {
  const code = exportToNodeWs('wss://api.example.com/stream');
  assert.match(code, /import WebSocket from 'ws'/);
  assert.match(code, /new WebSocket\('wss:\/\/api\.example\.com\/stream'\)/);
  assert.match(code, /ws\.on\('message'/);
});

test('exportToSocketIo generates Socket.io v4 client code', () => {
  const code = exportToSocketIo('https://api.example.com');
  assert.match(code, /import \{ io \} from 'socket\.io-client'/);
  assert.match(code, /io\('https:\/\/api\.example\.com'/);
  assert.match(code, /socket\.on\('connect'/);
});
