# activate-uci-node

Starts the **unelevated UCI** (Unique Client Identity) MCP server.
DBUG without the e. Bugs are free !!!

## Staging

These wrappers are the **foundation-stage home** of this logic (transition
from pre-foundation to first foundation). At pre-foundation install time a
new user only downloads and runs the executable/installer; they do not yet
have the dbug folder, so the initialize script is self-contained and
embeds/materialises the UCI/UBI MCP server logic itself, consistent with
this design. Nothing at install time depends on this directory existing.

## Ruling

Douglas, 2026-12-18: the documentation is correct and the installer script
must match it. Unelevated UCI binds **ending 04** — canonical **2004**,
scenario two **5004 / 5104 / …**. Elevated UCI would bind ending 24
(canonical 2024, scenario two 5024/5124) and is **not** started here: the
UCI node is unelevated at the moment. Pre-foundation initialize creates six
running servers (per instance: Orchestrator, unelevated UBI, unelevated
UCI); the supervisor starts no canonical services by default.

## Modes

Explicit `--mode` (or `BUGWORLD_NODE_MODE`); default `activate`:

1. `materialise` — create/materialise the MCP server code at `--location`
   (default `./materialised/<service>/server.js`); binds no port.
2. `activate` — activate existing code **unelevated** (ending 04 UCI /
   05 UBI). This is the pre-foundation installer path: materialise, then
   activate unelevated.
3. `activate-elevated` — activate an **elevated** MCP server at a
   completely different location (`--location`, default
   `./elevated/<service>/server.js`, must exist and must differ from the
   unelevated location), ending 24 for UCI (5024/5124). Not used at
   pre-foundation; UCI is unelevated at the moment.

Mode, elevation, location and port are logged on every start; invalid
modes/locations fail with exit code 2 and bind nothing.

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

Boss heartbeat (2026-12-18): at startup this server pings its boss
Orchestrator (`POST /bughub/v1/mcp-servers/heartbeat`, event
`register`) and heartbeats every `BUGWORLD_HEARTBEAT_SECONDS`
(default 15; stale after 45s, offline after 60s, one
row per service overwritten each beat, transitions only logged);
the Orchestrator records last-seen/status in that
Bug World's `.bughub` bugbase.db. Boss address from
`BUGWORLD_ORCHESTRATOR_URL` or `BUGWORLD_ORCHESTRATOR_PORT`.
Health/MCP responses carry CORS headers for the dashboard.
