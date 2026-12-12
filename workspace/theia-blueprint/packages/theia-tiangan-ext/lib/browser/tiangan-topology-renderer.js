"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TianganTopologyRenderer = void 0;
const react_1 = __importDefault(require("@theia/core/shared/react"));
class TianganTopologyRenderer {
    static render(props) {
        const agentsArray = Array.isArray(props.agents) ? props.agents : Object.values(props.agents || {}).filter((item) => item && typeof item === 'object' && item.id);
        if (agentsArray.length === 0) {
            return react_1.default.createElement('div', { style: { padding: '20px', textAlign: 'center', color: 'var(--theia-disabled-foreground)' } }, 'No agents to display in topology.');
        }
        const nodeWidth = 180;
        const nodeHeight = 120;
        const gapX = 40;
        const gapY = 40;
        const cols = 2;
        const containerWidth = (cols * nodeWidth) + ((cols - 1) * gapX) + 40;
        const rows = Math.ceil(agentsArray.length / cols);
        const containerHeight = Math.max((rows * nodeHeight) + ((rows - 1) * gapY) + 40, 200);
        const lines = [];
        // ONLY Orchestrator Topology Lines (Dashed) � Dependency lines REMOVED
        const orchestratorIdx = agentsArray.findIndex((a) => a.id === 'orchestrator');
        if (orchestratorIdx >= 0) {
            agentsArray.forEach((agent, index) => {
                if (agent.id === 'orchestrator')
                    return;
                const sourceCol = orchestratorIdx % cols;
                const sourceRow = Math.floor(orchestratorIdx / cols);
                const targetCol = index % cols;
                const targetRow = Math.floor(index / cols);
                const x1 = 20 + (sourceCol * (nodeWidth + gapX)) + (nodeWidth / 2);
                const y1 = 20 + (sourceRow * (nodeHeight + gapY)) + (nodeHeight / 2);
                const x2 = 20 + (targetCol * (nodeWidth + gapX)) + (nodeWidth / 2);
                const y2 = 20 + (targetRow * (nodeHeight + gapY)) + (nodeHeight / 2);
                lines.push(react_1.default.createElement('line', { key: `topo-${agent.id}`, x1, y1, x2, y2, stroke: 'var(--theia-description-foreground)', strokeWidth: 2, strokeDasharray: '5,5' }));
            });
        }
        const nodes = agentsArray.map((agent, index) => {
            var _a, _b, _c;
            const col = index % cols;
            const row = Math.floor(index / cols);
            const x = 20 + (col * (nodeWidth + gapX));
            const y = 20 + (row * (nodeHeight + gapY));
            const statusUpper = (agent.status || '').toUpperCase();
            const isOptimal = statusUpper === 'OPTIMAL' || statusUpper === 'ONLINE';
            const isDegraded = statusUpper === 'WARN' || statusUpper === 'DEGRADED';
            const statusColor = isOptimal ? 'var(--theia-success-color)' : isDegraded ? 'var(--theia-warn-color)' : 'var(--theia-error-color)';
            const now = Date.now();
            const lastHeartbeat = agent.lastHeartbeat || 0;
            const isFresh = (now - lastHeartbeat) < 10000;
            const pulseStyle = isFresh ? { boxShadow: '0 0 8px rgba(0, 255, 0, 0.7)', transition: 'box-shadow 0.3s ease-in-out' } : { boxShadow: '0 0 4px rgba(0, 0, 0, 0.2)' };
            const capabilities = agent.capabilities || [];
            const capString = Array.isArray(capabilities) ? capabilities.slice(0, 2).join(', ') + (capabilities.length > 2 ? '...' : '') : 'None';
            const memPct = ((_a = agent.metrics) === null || _a === void 0 ? void 0 : _a.memPct) || 0;
            const cpuPct = ((_b = agent.metrics) === null || _b === void 0 ? void 0 : _b.cpuPct) || 0;
            const hasCpu = ((_c = agent.metrics) === null || _c === void 0 ? void 0 : _c.hasCpu) || false;
            return react_1.default.createElement('foreignObject', { key: `node-${agent.id}`, x, y, width: nodeWidth, height: nodeHeight }, react_1.default.createElement('div', {
                style: Object.assign({ width: '100%', height: '100%', background: 'var(--theia-layout-color2)', border: `2px solid ${statusColor}`, borderRadius: '6px', padding: '8px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }, pulseStyle)
            }, react_1.default.createElement('div', null, react_1.default.createElement('div', { style: { fontWeight: 'bold', fontSize: '12px', marginBottom: '2px', color: 'var(--theia-foreground)' } }, agent.name || agent.id), react_1.default.createElement('div', { style: { fontSize: '10px', color: statusColor, marginBottom: '4px' } }, `? ${agent.status || 'UNKNOWN'}`)), react_1.default.createElement('div', { style: { border: '1px solid var(--theia-border-color)', borderRadius: '2px', overflow: 'hidden' } }, react_1.default.createElement('div', { style: { width: '100%', height: '6px', background: 'var(--theia-layout-color0)' } }, react_1.default.createElement('div', { style: { width: `${memPct}%`, height: '100%', background: 'linear-gradient(90deg, #00cc66, #00ff88)', transition: 'width 0.3s ease' } }))), hasCpu ? react_1.default.createElement('div', { style: { marginTop: '4px', border: '1px solid var(--theia-border-color)', borderRadius: '2px', overflow: 'hidden' } }, react_1.default.createElement('div', { style: { width: '100%', height: '6px', background: 'var(--theia-layout-color0)' } }, react_1.default.createElement('div', { style: { width: `${cpuPct}%`, height: '100%', background: 'linear-gradient(90deg, #ff8800, #ffaa00)', transition: 'width 0.3s ease' } }))) : null, react_1.default.createElement('div', { style: { fontSize: '9px', color: 'var(--theia-description-foreground)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, capString)));
        });
        return react_1.default.createElement('div', { className: 'tiangan-topology-container', style: { width: '100%', minHeight: '200px', background: 'var(--theia-layout-color0)', borderRadius: '4px', border: '1px solid var(--theia-border-color)', overflow: 'auto', padding: '10px' } }, react_1.default.createElement('svg', { width: containerWidth, height: containerHeight, style: { display: 'block', margin: '0 auto' } }, lines, nodes));
    }
}
exports.TianganTopologyRenderer = TianganTopologyRenderer;
//# sourceMappingURL=tiangan-topology-renderer.js.map