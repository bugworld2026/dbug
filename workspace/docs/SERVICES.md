# Services

## activate-uci-node / activate-ubi-node (2026-12-18)

Pure-JavaScript wrappers in `workspace/services/activate-uci-node` and
`workspace/services/activate-ubi-node`, sharing logic in
`workspace/services/_shared`. No dependencies, no build step. Three
explicit modes: `materialise` (create the MCP server code, bind
nothing), `activate` (start existing code unelevated — UCI ending 04,
5004/5104, canonical 2004; UBI ending 05, 5005/5105, canonical 2005),
and `activate-elevated` (elevated server at a completely different
location; elevated UCI ending 24, 5024/5124, and elevated UBI ending 25, 5025/5125, not started in pre-foundation — elevated means admin role, none created yet). These wrappers are the foundation-stage home of the
logic: at pre-foundation install time the new user only downloads and
runs the executable and does not yet have the dbug folder, so the
initialize script embeds/materialises the UCI/UBI logic itself.
`services_manifest.json` (Bug World branch of sessions, inside
`config`) records available services; at pre-foundation it is pretty
much empty except these two wrappers, canonical services are empty,
canonical services are empty, the supervisor starts no canonical services by default and autostarts only the six running servers (no Theia), and the manifest records all six with activated/running status and timestamp.

## tiangan-core

Core service, port 2001. Source in `workspace/tiangan-core/src` and `routes`. Compiled `lib/` output is build output and is not committed.

## theia-blueprint

Eclipse Theia blueprint in `workspace/theia-blueprint`, one of the few services already working well. Upstream Eclipse Public License 2.0; its `LICENSE` and `NOTICE.md` are kept untouched. Build output (`applications/browser/lib`, node_modules) is not committed; rebuild from source with the package manager pinned in the workspace.

## Tests

`workspace/tests/lean_test` contains a Lean test project.

## Tools and docs

`workspace/tools` starts as empty folders, clean to build into for BUGWORLD 2027. Documentation lives in `workspace/docs`.

## Final pre-foundation state, 2026-12-18 (Muse Productions sandbox)

- **Six running servers** (scenario two, two instances): per instance
  Orchestrator (5026 dominant / 5126 subsidiary), unelevated UBI
  (5005/5105, ending 05, canonical 2005) and unelevated UCI
  materialised **and activated** (5004/5104, ending 04, canonical 2004).
  Elevated UCI ending **24** (2024; 5024/5124) and elevated UBI ending
  **25** (2025; 5025/5125) are canonical but **not started**: elevated
  means admin role, none are created in pre-foundation.
- **`services_manifest.json`** (Bug World branch of sessions, inside
  `config`) is created, then checked, then records all six running
  servers (`activated/running`, timestamp, health URL) in every
  instance manifest. Canonical services are empty; the supervisor
  starts no canonical services by default and autostarts **only the
  six** — explicitly not the Theia blueprint. Later scripts check the
  manifest for available services and user intent.
- **Five-cell port ruling:** the dominant Orchestrator allocates in
  batches of ten, cells 90-99, 80-89, 70-79, 60-69, 50-59; the
  zero-ending port is preferred unused, emergency only; 9 usable per
  cell, **45 total**. Ending 49 is unavailable (Orchestrator ending
  matches the year: 5026 in 2026 to 5049 in 2049).
- **Safety lock:** the entire 5000-5999 series (1000 ports) is reserved
  for Bug World use while the lock is on — 10 canonical scenario-two
  projects x 100 ports. The user may take the lock off and use the
  5000 series differently; other project sets lack this security.
- **Wrappers:** `dbug/workspace/services/activate-uci-node` and
  `activate-ubi-node` (pure JavaScript, `_shared`, modes
  `materialise` / `activate` / `activate-elevated`) are the
  foundation-stage home of the logic; the pre-foundation installer is
  self-contained and embeds/materialises UCI/UBI itself, because the
  new user only downloads and runs the executable and does not yet
  have the dbug folder.
- **Dashboards:** the installer embeds `dashboard.html` and
  materialises `dbug/workspace/dashboard.html` into **every** instance
  with per-project config injection — each page shows **only its own
  project's three servers, 3 of 3**, with a sibling link.
- **Runtime index page:** the installer builds `index.html` at runtime
  in the top folder listing every active dashboard with role, ports
  and live 3-server status. Scenario one: one naked sibling pair at
  root, the index presents/links only its single dashboard, no links
  to other projects. Scenario two: 2 up to 10 dashboards,
  `bugworld_project_0` through `bugworld_project_9`, each linking to
  its own `dbug/workspace/dashboard.html`. **Only the index page opens
  in the user's default browser** after install; `--no-open` /
  `-NoOpen` (or `BUGWORLD_NO_OPEN=1`) skips, headless-safe, and a
  browser failure never fails the install.
- **PS1 mirror:** `scripts/initialize_ipo_regime.ps1` and
  `scripts/delete_ipo_regime.ps1` mirror the shell final state
  (dashboard embedding and per-project injection, `Write-IndexPage`,
  `Start-Process` opening **only the index**, `-NoOpen`). **Untested
  on Windows** until Sunday 2026-12-20 on **BUGBASE PC1** (Windows 10,
  modest RAM — deliberately an old machine, because new users may not
  have up-to-date computers; BUGBASE PC2 is the Windows 11 main
  machine with the original structure, BUGBASE PC3 has very little
  RAM).
- **Review state:** sandbox branch `muse-productions-sandbox-2026-12-18`,
  pull requests **#2 in both repositories, DO NOT MERGE** until
  Douglas / M Pro / M4 review and the Sunday Windows test, ahead of
  the **2026-12-22 hard-lock**.

Bugs are free !!!
