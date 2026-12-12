# Services

## tiangan-core

Core service, port 2001. Source in `workspace/tiangan-core/src` and `routes`. Compiled `lib/` output is build output and is not committed.

## theia-blueprint

Eclipse Theia blueprint in `workspace/theia-blueprint`, one of the few services already working well. Upstream Eclipse Public License 2.0; its `LICENSE` and `NOTICE.md` are kept untouched. Build output (`applications/browser/lib`, node_modules) is not committed; rebuild from source with the package manager pinned in the workspace.

## Tests

`workspace/tests/lean_test` contains a Lean test project.

## Tools and docs

`workspace/tools` starts as empty folders, clean to build into for BUGWORLD 2027. Documentation lives in `workspace/docs`.
