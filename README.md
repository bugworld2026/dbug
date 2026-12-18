# DBUG

**Bugs are free !!!**

DBUG is spelled without an e. This repository is the common shape of a BUGWORLD instance: the parts that are the same for every instance, cherry-picked, with nothing behind the memory wall.

## Layout

Top-level directories are shape only: `agent`, `alias`, `cassette`, `channel`, `dev`, `forum`, `group`, `id`, `openid`, `space`, `superid`, `team`. Deeper content lives only in `workspace`:

- `workspace/dashboard.html` — the agent-dashboard service page; shows the six scenario-two servers (Orchestrator, unelevated UBI, unelevated UCI for `bugworld_project_0` dominant and `bugworld_project_1` subsidiary)
- `workspace/services/activate-uci-node`, `workspace/services/activate-ubi-node` — pure-JavaScript wrappers (with `_shared`) for the unelevated UCI/UBI MCP servers; modes `materialise` / `activate` / `activate-elevated`. Foundation-stage home: at pre-foundation install the user runs only the executable and does not yet have this folder, so the installer is self-contained (2026-12-18)
- `workspace/theia-blueprint` — Eclipse Theia blueprint, working well; carries its own Eclipse Public License 2.0 `LICENSE` and `NOTICE.md`, kept untouched
- `workspace/tiangan-core` — core service, port 2001
- `workspace/tests/lean_test` — Lean test
- `workspace/docs` — documentation (uploaded at v1.2)
- `workspace/tools` — empty folders, clean to build into for BUGWORLD 2027

No sessions, secrets, environment files, databases, runtime state or generated identity material belong in this repository. See `.gitignore`.

## Governance in one paragraph

admin-p, admin-q and admin-m are the simulated Admin Triad for Team 272878, and may continue in simulated ELEVATED admin_roles throughout, until all three are formally ELEVATED to GRADE 1, recorded in the client bugbase.db. FIRST FOUNDATION is ATA with one team, and that team must be Team 000000. SECOND FOUNDATION is DOUBLE_ATA: Team 000000 plus any other second team in addition. The Dashboard Secret Agents belong to Team 000000 and are not the simulated admin roles.

## Installation

Installation files live in the companion **bughub** repository, open source, including the Rust/Tauri wrapper source for Windows and Linux.

## Licence

Apache-2.0, except `workspace/theia-blueprint`, which carries its own licence as noted above.

Bugs are free !!!
