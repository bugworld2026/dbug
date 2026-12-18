'use strict';
/**
 * activate-ubi-node — starts the unelevated UBI (Unique Bugworld Identity)
 * MCP server. Ending 05: canonical 2005, scenario two 5005/5105/...
 * Ruling: Douglas, 2026-12-18. Bugs are free !!!
 */
const { activateNode } = require('../_shared/activate-node');

if (require.main === module) {
  activateNode({
    service: 'activate-ubi-node',
    node: 'UBI',
    defaultPort: 5005,
    canonicalPort: 2005,
    portEnding: 5,
    elevatedDefaultPort: 5025,
    elevatedCanonicalPort: 2025,
    envPort: 'BUGWORLD_UBI_PORT',
  });
}
