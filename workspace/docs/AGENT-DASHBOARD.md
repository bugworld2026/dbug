# Agent dashboard

`workspace/dashboard.html` is the agent-dashboard service page. Open it in a browser; it checks service health against localhost and shows unreachable services honestly as not running here.

Tabs: Services, Governance, Commands, About.

- Services (updated 2026-12-18): the **six scenario-two servers**, grouped by instance — `bugworld_project_0` (DOMINANT): Bughub Orchestrator 5026, unelevated UBI 5005, unelevated UCI 5004; `bugworld_project_1` (SUBSIDIARY): Orchestrator 5126, unelevated UBI 5105, unelevated UCI 5104. Each card shows status, port, node/elevation, health URL, last-checked time and latency, with a summary of how many of the six are online and auto-refresh. Elevated UCI (ending 24) and canonical services are not started in pre-foundation.
- Governance: simulated admin roles for Team 272878, reserved ports, FIRST and SECOND FOUNDATION.
- Commands: dispatch through the dominant Orchestrator on port 5026, only when Dispatch is pressed.
- About: pre-foundation IPO regime, six-server scenario two.

Only services that exist and work are listed. Stale and not-yet-working services are not shown.

Bugs are free !!!

Dashboard (Douglas, 2026-12-18): the installer embeds
`dbug/workspace/dashboard.html` and materialises it into **every**
instance (`bugworld_project_0/dbug/workspace/dashboard.html` and
`bugworld_project_1/dbug/workspace/dashboard.html`; root pair likewise),
so a new user needs no dbug folder first. After install the first two
dashboard pages are opened in the user's default browser
(`xdg-open`/`open` on Linux/macOS, `Start-Process` in the PS1 mirror).
`--no-open` / `-NoOpen` (or `BUGWORLD_NO_OPEN=1`) skips opening;
headless/no-display and browser failures never fail the install.
