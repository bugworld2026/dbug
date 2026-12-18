'use strict';
/**
 * Shared activation logic for the unelevated UCI / UBI node wrappers.
 *
 * Pre-foundation, pure JavaScript, no dependencies, Node >= 18.
 * Ruling (Douglas, 2026-12-18): documentation is correct; unelevated UCI
 * binds ending 04 (canonical 2004; 5004/5104 in scenario two), unelevated
 * UBI binds ending 05 (canonical 2005; 5005/5105). Elevated UCI would be
 * ending 24 (canonical 2024) and is NOT started here. The supervisor starts
 * no canonical services by default; these wrappers are started explicitly
 * by the installer / supervisor when ruled.
 *
 * DBUG without the e. Bugs are free !!!
 */
const http = require('node:http');
const fs = require('node:fs');

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--port') out.port = Number(argv[++i]);
    else if (a === '--host') out.host = argv[++i];
    else if (a === '--instance') out.instance = argv[++i];
    else if (a.startsWith('--port=')) out.port = Number(a.slice(7));
    else if (a.startsWith('--host=')) out.host = a.slice(7);
    else if (a.startsWith('--instance=')) out.instance = a.slice(11);
  }
  return out;
}

/**
 * @param {object} cfg
 * @param {string} cfg.service      e.g. 'activate-uci-node'
 * @param {string} cfg.node         'UCI' | 'UBI'
 * @param {number} cfg.defaultPort  scenario-two first-instance port
 * @param {number} cfg.canonicalPort root/canonical port
 * @param {number} cfg.portEnding   4 for UCI, 5 for UBI
 * @param {string} cfg.envPort      node-specific env var name
 */
function activateNode(cfg) {
  const args = parseArgs(process.argv.slice(2));
  const port = Number(
    args.port || process.env[cfg.envPort] || process.env.BUGWORLD_NODE_PORT || cfg.defaultPort
  );
  const host = args.host || process.env.BUGWORLD_NODE_HOST || '127.0.0.1';
  const instance = args.instance || process.env.BUGWORLD_INSTANCE || 'bugworld_project_0';
  const startedAt = new Date().toISOString();
  const pidFile = process.env.BUGWORLD_PID_FILE || '';
  const heartbeatFile = process.env.BUGWORLD_HEARTBEAT_FILE || '';

  const identity = () => ({
    status: 'ok',
    service: cfg.service,
    node: cfg.node,
    elevation: 'unelevated',
    phase: 'pre-foundation',
    host,
    port,
    canonical_port: cfg.canonicalPort,
    port_ending: cfg.portEnding,
    instance,
    pid: process.pid,
    started_at: startedAt,
    uptime_seconds: Math.round(process.uptime()),
  });

  const server = http.createServer((req, res) => {
    const send = (code, obj) => {
      const body = JSON.stringify(obj);
      res.writeHead(code, { 'content-type': 'application/json', 'content-length': Buffer.byteLength(body) });
      res.end(body);
    };
    const url = new URL(req.url || '/', `http://${host}:${port}`);
    if (req.method === 'GET' && (url.pathname === '/health' || url.pathname === '/')) {
      send(200, identity());
      return;
    }
    if (req.method === 'POST' && url.pathname === '/mcp') {
      let data = '';
      req.on('data', (c) => { data += c; if (data.length > 1_000_000) req.destroy(); });
      req.on('end', () => {
        let msg = {};
        try { msg = JSON.parse(data || '{}'); } catch { /* handled below */ }
        const id = msg.id ?? null;
        if (msg.method === 'initialize') {
          send(200, { jsonrpc: '2.0', id, result: {
            protocolVersion: 'pre-foundation-stub',
            serverInfo: { name: cfg.service, version: '0.1.0' },
            capabilities: {},
            bugworld: identity(),
          } });
        } else if (msg.method === 'ping') {
          send(200, { jsonrpc: '2.0', id, result: identity() });
        } else {
          send(200, { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found (pre-foundation stub): ${msg.method || ''}` } });
        }
      });
      return;
    }
    send(404, { status: 'not_found', service: cfg.service, path: url.pathname });
  });

  let heartbeatTimer = null;
  const writeHeartbeat = () => {
    if (!heartbeatFile) return;
    try { fs.writeFileSync(heartbeatFile, JSON.stringify({ ...identity(), last_heartbeat_at: new Date().toISOString() })); } catch { /* installer records authoritative status in bugbase.db */ }
  };

  server.listen(port, host, () => {
    if (pidFile) { try { fs.writeFileSync(pidFile, String(process.pid)); } catch { /* non-fatal */ } }
    writeHeartbeat();
    if (heartbeatFile) heartbeatTimer = setInterval(writeHeartbeat, 2000);
    console.log(JSON.stringify({ event: 'listening', ...identity() }));
  });
  server.on('error', (err) => {
    console.error(JSON.stringify({ event: 'error', service: cfg.service, port, message: err.message }));
    process.exitCode = 1;
  });

  const stop = (signal) => {
    console.log(JSON.stringify({ event: 'stopping', service: cfg.service, signal }));
    if (heartbeatTimer) clearInterval(heartbeatTimer);
    if (pidFile) { try { fs.unlinkSync(pidFile); } catch { /* already gone */ } }
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 3000).unref();
  };
  process.on('SIGTERM', () => stop('SIGTERM'));
  process.on('SIGINT', () => stop('SIGINT'));
  return server;
}

module.exports = { activateNode };
