#!/usr/bin/env node
// Serves a game-plan folder to this computer only, so the dashboard can be opened at
// http://localhost:<port>/dashboard.html when a preview pane cannot read local files.
//
//   node serve_dashboard.mjs [folder] [port]
//
// folder defaults to "game-plan", port to 4777 (or the PORT environment variable).
// Read-only, no dependencies, reachable from this machine and nowhere else.

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, join, extname, sep } from 'node:path';

const root = resolve(process.argv[2] || 'game-plan');
const port = Number(process.argv[3] || process.env.PORT || 4777);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png'
};

const text = (res, code, message) => {
  res.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(message);
};

const server = createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return text(res, 405, 'Method not allowed');
  let path;
  try {
    path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    return text(res, 400, 'Bad request');
  }
  if (path === '/') path = '/dashboard.html';
  const file = resolve(join(root, path));
  // Never serve anything outside the chosen folder.
  if (!file.startsWith(root + sep)) return text(res, 403, 'Forbidden');
  try {
    const body = await readFile(file);
    res.writeHead(200, {
      'Content-Type': TYPES[extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch {
    text(res, 404, 'Not found');
  }
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Choose another: node serve_dashboard.mjs "${process.argv[2] || 'game-plan'}" ${port + 1}`);
  } else {
    console.error(e.message);
  }
  process.exit(1);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Dashboard: http://localhost:${port}/dashboard.html`);
  console.log(`Serving ${root} to this computer only. Press Ctrl+C to stop.`);
});
