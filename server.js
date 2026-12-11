const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = 3000;
const load = (file) => fs.readFileSync(path.join(__dirname, 'public', file));

// Only these files are ever served; they are read once at startup.
const files = {
  '/': ['text/html; charset=utf-8', load('index.html')],
  '/style.css': ['text/css; charset=utf-8', load('style.css')],
  '/convert.js': ['text/javascript; charset=utf-8', load('convert.js')],
  '/app.js': ['text/javascript; charset=utf-8', load('app.js')],
  '/health': ['application/json', '{"status":"ok"}'],
};

const server = http.createServer((req, res) => {
  const route = req.url.split('?')[0];
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "default-src 'self'; img-src 'self' data:");
  if (!Object.hasOwn(files, route)) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
    return;
  }
  const [type, body] = files[route];
  res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache' });
  res.end(body);
});

server.listen(PORT, '0.0.0.0', () => console.log(`Listening on ${PORT}`));
process.on('SIGTERM', () => server.close(() => process.exit(0)));
