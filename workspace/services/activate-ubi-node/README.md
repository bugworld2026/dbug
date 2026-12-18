# activate-ubi-node

Starts the **unelevated UBI** (Unique Bugworld Identity) MCP server.
DBUG without the e. Bugs are free !!!

## Ruling

Douglas, 2026-12-18: unelevated UBI binds **ending 05** — canonical
**2005**, scenario two **5005 / 5105 / …**. Pre-foundation initialize
creates six running servers (per instance: Orchestrator, unelevated UBI,
unelevated UCI); the supervisor starts no canonical services by default.

## Run

Pure JavaScript, no dependencies, no build step, Node >= 18:

```sh
node workspace/services/activate-ubi-node/index.js            # 127.0.0.1:5005
node workspace/services/activate-ubi-node/index.js --port 5105
BUGWORLD_UBI_PORT=5105 node workspace/services/activate-ubi-node/index.js
```

Config: `--port`, `--host`, `--instance`, or env `BUGWORLD_UBI_PORT`,
`BUGWORLD_NODE_PORT`, `BUGWORLD_NODE_HOST`, `BUGWORLD_INSTANCE`,
`BUGWORLD_PID_FILE`, `BUGWORLD_HEARTBEAT_FILE`. Host defaults to
`127.0.0.1` only.

## Endpoints (pre-foundation stub)

- `GET /health` — JSON: service, node `UBI`, `elevation: "unelevated"`,
  port, canonical port, port ending, instance, pid, uptime.
- `POST /mcp` — minimal JSON-RPC stub: `initialize` and `ping`.

Graceful stop on SIGTERM/SIGINT; pid file removed on stop. The installer
records UBI/UCI status in the client `sessions/.../db/bugbase.db` and the
safety lock reserving the 5000 series; this wrapper only binds and answers.
Shared logic lives in `../_shared/activate-node.js` so UBI and UCI cannot
drift apart on health, heartbeat or shutdown behaviour. Manifest-friendly
metadata is in `package.json` under `bugworld`, for
`services_manifest.json` (Bug World branch of sessions, inside `config`,
written at install time).
