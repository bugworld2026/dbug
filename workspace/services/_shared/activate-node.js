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
const path = require('node:path');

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
    else if (a === '--mode') out.mode = argv[++i];
    else if (a.startsWith('--mode=')) out.mode = a.slice(7);
    else if (a === '--location') out.location = argv[++i];
    else if (a.startsWith('--location=')) out.location = a.slice(11);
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
const MODES = ['materialise', 'activate', 'activate-elevated'];

function materialise(cfg, location, elevation) {
  // Write a self-contained copy of this activation logic plus the node
  // config to `location`. Creates code only; binds no port.
  const shared = fs.readFileSync(__filename, 'utf8').replace(/module\.exports.*$/s, '');
  const code = shared + "\nactivateNode(" + JSON.stringify(cfg) + ");\n";
  fs.mkdirSync(path.dirname(location), { recursive: true });
  fs.writeFileSync(location, code);
  console.log(JSON.stringify({ event: 'materialised', service: cfg.service, node: cfg.node, mode: 'materialise', elevation, location }));
  return location;
}

function activateNode(cfg) {
  const args = parseArgs(process.argv.slice(2));
  const mode = args.mode || process.env.BUGWORLD_NODE_MODE || 'activate';
  if (!MODES.includes(mode)) {
    console.error(JSON.stringify({ event: 'error', service: cfg.service, message: `Invalid --mode '${mode}'. Use materialise, activate or activate-elevated.` }));
    process.exitCode = 2;
    return null;
  }
  const elevation = mode === 'activate-elevated' ? 'elevated' : 'unelevated';
  const defaultLocation = path.join(process.cwd(), elevation === 'elevated' ? 'elevated' : 'materialised', cfg.service, 'server.js');
  const location = args.location || process.env.BUGWORLD_NODE_LOCATION || defaultLocation;
  if (mode === 'materialise') { materialise(cfg, location, elevation); return null; }
  if (mode === 'activate-elevated') {
    const unelevatedLocation = path.join(process.cwd(), 'materialised', cfg.service, 'server.js');
    if (path.resolve(location) === path.resolve(unelevatedLocation)) {
      console.error(JSON.stringify({ event: 'error', service: cfg.service, mode, message: 'Elevated location must be completely different from the unelevated location.' }));
      process.exitCode = 2; return null;
    }
    if (!fs.existsSync(location)) {
      console.error(JSON.stringify({ event: 'error', service: cfg.service, mode, location, message: 'Elevated server code does not exist at location; materialise it there first.' }));
      process.exitCode = 2; return null;
    }
  }
  const port = Number(
    args.port || process.env[cfg.envPort] || process.env.BUGWORLD_NODE_PORT || (elevation === 'elevated' ? cfg.elevatedDefaultPort : cfg.defaultPort)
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
    elevation, mode, location,
    phase: 'pre-foundation',
    host,
    port,
    canonical_port: cfg.canonicalPort,
    port_ending: cfg.portEnding,
    port_ending_label: String(cfg.portEnding).padStart(2, '0'),
    instance,
    instance_id: process.env.BUGWORLD_INSTANCE_ID || null,
    guid_ba: process.env.GUID_BA || null,
    guid_ca: process.env.GUID_CA || null,
    pid: process.pid,
    started_at: startedAt,
    uptime_seconds: Math.round(process.uptime()),
  });

  // Boss registration ping + heartbeat (Douglas ruling 2026-12-18):
  // ping the boss Orchestrator at startup so it is aware this server
  // exists, then heartbeat every BUGWORLD_HEARTBEAT_SECONDS (default
  // 10); recorded in that Bug World's .bughub bugbase.db.
  const bossBase = process.env.BUGWORLD_ORCHESTRATOR_URL
    || (process.env.BUGWORLD_ORCHESTRATOR_PORT
        ? `http://127.0.0.1:${process.env.BUGWORLD_ORCHESTRATOR_PORT}` : null);
  const pingBoss = async (event) => {
    if (!bossBase) return;
    try {
      await fetch(`${bossBase}/bughub/v1/mcp-servers/heartbeat`, {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...identity(), event, health: 'ok',
          server_key: `${cfg.node}:${port}` }) });
    } catch { /* heartbeat must never stop serving */ }
  };

  const server = http.createServer((req, res) => {
    const cors = { 'access-control-allow-origin': '*',
      'access-control-allow-methods': 'GET, POST, OPTIONS',
      'access-control-allow-headers': 'Content-Type' };
    const send = (code, obj) => {
      const body = JSON.stringify(obj);
      res.writeHead(code, { 'content-type': 'application/json', 'content-length': Buffer.byteLength(body), ...cors });
      res.end(body);
    };
    const url = new URL(req.url || '/', `http://${host}:${port}`);
    if (req.method === 'OPTIONS') { res.writeHead(204, cors); res.end(); return; }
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
    pingBoss('register');
    const hbSeconds = Number(process.env.BUGWORLD_HEARTBEAT_SECONDS || 15);
    setInterval(() => pingBoss('heartbeat'), (hbSeconds > 0 ? hbSeconds : 15) * 1000).unref();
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
