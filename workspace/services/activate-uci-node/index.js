'use strict';
/**
 * activate-uci-node — starts the unelevated UCI (Unique Client Identity)
 * MCP server. Ending 04: canonical 2004, scenario two 5004/5104/...
 * Elevated UCI (ending 24, canonical 2024) is not started here.
 * Ruling: Douglas, 2026-12-18. Bugs are free !!!
 */
const { activateNode } = require('../_shared/activate-node');

if (require.main === module) {
  activateNode({
    service: 'activate-uci-node',
    node: 'UCI',
    defaultPort: 5004,
    canonicalPort: 2004,
    portEnding: 4,
    elevatedDefaultPort: 5024,
    elevatedCanonicalPort: 2024,
    envPort: 'BUGWORLD_UCI_PORT',
  });
}
