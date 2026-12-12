import axios from 'axios';

// SECURE ROUTING: Use Theia's backend proxy to avoid CORS and enforce security boundaries
const ORCHESTRATOR_PROXY_BASE = '/services/tiangan-proxy';

export interface TianganAgent {
    id: string;
    status: string;
    version?: string;
    capabilities?: string[];
    lastHeartbeat?: number;
}

export interface EcosystemState {
    ecosystem: string;
    healthScore: number;
    statusMessage: string;
    agentCount: number;
    agents: Record<string, TianganAgent>;
}

export class TianganBackendProxy {
    async getAgents(): Promise<TianganAgent[]> {
        const res = await axios.get(`${ORCHESTRATOR_PROXY_BASE}/agents`);
        return res.data;
    }

    async getTopology(): Promise<any> {
        const res = await axios.get(`${ORCHESTRATOR_PROXY_BASE}/topology`);
        return res.data;
    }

    async getLifecycle(): Promise<any> {
        const res = await axios.get(`${ORCHESTRATOR_PROXY_BASE}/lifecycle`);
        return res.data;
    }

    async getEcosystemState(): Promise<EcosystemState> {
        const res = await axios.get(`${ORCHESTRATOR_PROXY_BASE}/ecosystem/state`);
        return res.data;
    }

    async restartAgent(id: string): Promise<void> {
        // Send a valid, non-empty JSON payload to prevent express.json() 
        // from throwing a 400 error on an empty body with Content-Type: application/json
        await axios.post(`${ORCHESTRATOR_PROXY_BASE}/agents/${id}/restart`, { action: 'restart' });
    }

    async pingAgent(id: string): Promise<void> {
        await axios.get(`${ORCHESTRATOR_PROXY_BASE}/agents/${id}`);
    }
}