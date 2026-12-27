'use strict';

const http = require('node:http');
const port = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('X-Workshop', 'FSD-Workshop-I');
  res.end('Hello World');
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

server.on('error', (error) => {
  console.error('Server error:', error.message);
  process.exitCode = 1;
});
