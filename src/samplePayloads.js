// day-14-socketlab/src/samplePayloads.js
// Pre-configured WebSocket endpoints and message templates

export const SAMPLE_SOCKET_URLS = [
  { label: 'Built-in Simulated Echo Server', url: 'wss://mock.socketlab.internal/echo' },
  { label: 'Public Postman Echo Server', url: 'wss://ws.postman-echo.com/raw' },
  { label: 'Public WebSocket.org Echo', url: 'wss://echo.websocket.org' },
  { label: 'Binance Market Stream', url: 'wss://stream.binance.com:9443/ws' }
];

export const SAMPLE_PAYLOADS = [
  {
    name: 'Heartbeat Ping',
    data: JSON.stringify({ type: 'ping', clientTime: Date.now() }, null, 2)
  },
  {
    name: 'Realtime Chat Message',
    data: JSON.stringify({
      event: 'message:send',
      channel: 'general-engineering',
      sender: { id: 'usr_42', name: 'Elena Rostova' },
      text: 'WebSocket frame benchmark complete. Zero packet drop.',
      sentAt: new Date().toISOString()
    }, null, 2)
  },
  {
    name: 'Ticker Channel Subscription',
    data: JSON.stringify({
      action: 'subscribe',
      topics: ['crypto.btc_usd.trades', 'crypto.eth_usd.orderbook'],
      auth_token: 'ws_token_sample_123'
    }, null, 2)
  },
  {
    name: 'IoT Telemetry Frame',
    data: JSON.stringify({
      sensorId: 'sensor_rack_04B',
      reading: {
        tempCelsius: 22.8,
        humidityPct: 44.2,
        voltage: 12.04
      },
      status: 'nominal'
    }, null, 2)
  }
];
