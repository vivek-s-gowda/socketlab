// day-14-socketlab/src/socketEngine.js
// WebSocket client manager, frame stream logger & client code exporters

export const WS_CLOSE_CODES = {
  1000: 'Normal Closure: Connection successfully closed',
  1001: 'Going Away: Client or server navigating away',
  1002: 'Protocol Error: Terminated due to protocol violation',
  1003: 'Unsupported Data: Received incompatible frame type',
  1006: 'Abnormal Closure: Connection dropped without TCP close frame',
  1008: 'Policy Violation: Message violated application policy',
  1009: 'Message Too Big: Frame exceeds maximum permitted size',
  1011: 'Internal Error: Server encountered unexpected condition'
};

/**
 * Attempts to parse string as JSON, or returns raw string.
 */
export function formatMessage(str) {
  if (typeof str !== 'string') return JSON.stringify(str, null, 2);
  try {
    const parsed = JSON.parse(str);
    return JSON.stringify(parsed, null, 2);
  } catch {
    return str;
  }
}

/**
 * Calculates byte size of message string.
 */
export function getMessageSize(str) {
  const enc = new TextEncoder();
  return enc.encode(typeof str === 'string' ? str : JSON.stringify(str)).length;
}

/**
 * Exports client code for native browser WebSocket API.
 */
export function exportToBrowserWs(url, options = {}) {
  const { heartbeatSec = 30 } = options;
  return `// browser-websocket.js
// Native Browser WebSocket Client
const socket = new WebSocket('${url}');

socket.addEventListener('open', (event) => {
  console.log('Connected to ${url}');
  // Heartbeat ping interval
  setInterval(() => {
    if (socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ type: 'ping', t: Date.now() }));
    }
  }, ${heartbeatSec * 1000});
});

socket.addEventListener('message', (event) => {
  try {
    const payload = JSON.parse(event.data);
    console.log('Received JSON frame:', payload);
  } catch {
    console.log('Received text frame:', event.data);
  }
});

socket.addEventListener('close', (event) => {
  console.log(\`Socket closed: \${event.code} - \${event.reason}\`);
});

socket.addEventListener('error', (error) => {
  console.error('Socket error:', error);
});
`;
}

/**
 * Exports client code for Node.js 'ws' package.
 */
export function exportToNodeWs(url) {
  return `// node-ws-client.js
// Node.js WebSocket Client using 'ws' package
import WebSocket from 'ws';

const ws = new WebSocket('${url}');

ws.on('open', function open() {
  console.log('Connected to WebSocket server');
  ws.send(JSON.stringify({ event: 'subscribe', channel: 'telemetry' }));
});

ws.on('message', function message(data) {
  console.log('Received frame: %s', data);
});

ws.on('close', function close(code, reason) {
  console.log('Disconnected with code: %d, reason: %s', code, reason);
});

ws.on('error', console.error);
`;
}

/**
 * Exports client code for Socket.io v4 client.
 */
export function exportToSocketIo(url) {
  return `// socket-io-client.js
// Socket.io v4 Client
import { io } from 'socket.io-client';

const socket = io('${url}', {
  transports: ['websocket'],
  reconnectionAttempts: 5,
  reconnectionDelay: 1000
});

socket.on('connect', () => {
  console.log('Connected with socket ID:', socket.id);
  socket.emit('join_room', { room: 'lobby' });
});

socket.on('message', (data) => {
  console.log('Incoming event:', data);
});

socket.on('disconnect', (reason) => {
  console.log('Disconnected:', reason);
});
`;
}
