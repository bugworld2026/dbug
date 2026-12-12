"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TianganBackendProxy = void 0;
const axios_1 = __importDefault(require("axios"));
// SECURE ROUTING: Use Theia's backend proxy to avoid CORS and enforce security boundaries
const ORCHESTRATOR_PROXY_BASE = '/services/tiangan-proxy';
class TianganBackendProxy {
    async getAgents() {
        const res = await axios_1.default.get(`${ORCHESTRATOR_PROXY_BASE}/agents`);
        return res.data;
    }
    async getTopology() {
        const res = await axios_1.default.get(`${ORCHESTRATOR_PROXY_BASE}/topology`);
        return res.data;
    }
    async getLifecycle() {
        const res = await axios_1.default.get(`${ORCHESTRATOR_PROXY_BASE}/lifecycle`);
        return res.data;
    }
    async getEcosystemState() {
        const res = await axios_1.default.get(`${ORCHESTRATOR_PROXY_BASE}/ecosystem/state`);
        return res.data;
    }
    async restartAgent(id) {
        // Send a valid, non-empty JSON payload to prevent express.json() 
        // from throwing a 400 error on an empty body with Content-Type: application/json
        await axios_1.default.post(`${ORCHESTRATOR_PROXY_BASE}/agents/${id}/restart`, { action: 'restart' });
    }
    async pingAgent(id) {
        await axios_1.default.get(`${ORCHESTRATOR_PROXY_BASE}/agents/${id}`);
    }
}
exports.TianganBackendProxy = TianganBackendProxy;
//# sourceMappingURL=tiangan-backend-proxy.js.map