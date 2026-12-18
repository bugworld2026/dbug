# activate-uci-node

Starts the **unelevated UCI** (Unique Client Identity) MCP server.
DBUG without the e. Bugs are free !!!

## Ruling

Douglas, 2026-12-18: the documentation is correct and the installer script
must match it. Unelevated UCI binds **ending 04** — canonical **2004**,
scenario two **5004 / 5104 / …**. Elevated UCI would bind ending 24
(canonical 2024, scenario two 5024/5124) and is **not** started here: the
UCI node is unelevated at the moment. Pre-foundation initialize creates six
running servers (per instance: Orchestrator, unelevated UBI, unelevated
UCI); the supervisor starts no canonical services by default.

## Run

Pure JavaScript, no dependencies, no build step, Node >= 18:

```sh
node workspace/services/activate-uci-node/index.js            # 127.0.0.1:5004
node workspace/services/activate-uci-node/index.js --port 5104
BUGWORLD_UCI_PORT=5104 node workspace/services/activate-uci-node/index.js
```

Config: `--port`, `--host`, `--instance`, or env `BUGWORLD_UCI_PORT`,
`BUGWORLD_NODE_PORT`, `BUGWORLD_NODE_HOST`, `BUGWORLD_INSTANCE`,
`BUGWORLD_PID_FILE`, `BUGWORLD_HEARTBEAT_FILE`. Host defaults to
`127.0.0.1` only.

## Endpoints (pre-foundation stub)

- `GET /health` — JSON: service, node `UCI`, `elevation: "unelevated"`,
  port, canonical port, port ending, instance, pid, uptime.
- `POST /mcp` — minimal JSON-RPC stub: `initialize` and `ping`.

Graceful stop on SIGTERM/SIGINT; pid file removed on stop. The installer
records UCI registration and UBI/UCI status in the client
`sessions/.../db/bugbase.db` and the safety lock reserving the 5000 series;
this wrapper only binds and answers. Shared logic lives in
`../_shared/activate-node.js` so UCI and UBI cannot drift apart on health,
heartbeat or shutdown behaviour. Manifest-friendly metadata is in
`package.json` under `bugworld`, for `services_manifest.json` (Bug World
branch of sessions, inside `config`, written at install time).
