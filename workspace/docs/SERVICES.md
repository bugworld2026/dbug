# Services

## activate-uci-node / activate-ubi-node (2026-12-18)

Pure-JavaScript wrappers in `workspace/services/activate-uci-node` and
`workspace/services/activate-ubi-node`, sharing logic in
`workspace/services/_shared`. No dependencies, no build step. Three
explicit modes: `materialise` (create the MCP server code, bind
nothing), `activate` (start existing code unelevated — UCI ending 04,
5004/5104, canonical 2004; UBI ending 05, 5005/5105, canonical 2005),
and `activate-elevated` (elevated server at a completely different
location; elevated UCI ending 24, 5024/5124, not started in
pre-foundation). These wrappers are the foundation-stage home of the
logic: at pre-foundation install time the new user only downloads and
runs the executable and does not yet have the dbug folder, so the
initialize script embeds/materialises the UCI/UBI logic itself.
`services_manifest.json` (Bug World branch of sessions, inside
`config`) records available services; at pre-foundation it is pretty
much empty except these two wrappers, canonical services are empty,
and the supervisor starts no canonical services by default.

## tiangan-core

Core service, port 2001. Source in `workspace/tiangan-core/src` and `routes`. Compiled `lib/` output is build output and is not committed.

## theia-blueprint

Eclipse Theia blueprint in `workspace/theia-blueprint`, one of the few services already working well. Upstream Eclipse Public License 2.0; its `LICENSE` and `NOTICE.md` are kept untouched. Build output (`applications/browser/lib`, node_modules) is not committed; rebuild from source with the package manager pinned in the workspace.

## Tests

`workspace/tests/lean_test` contains a Lean test project.

## Tools and docs

`workspace/tools` starts as empty folders, clean to build into for BUGWORLD 2027. Documentation lives in `workspace/docs`.
