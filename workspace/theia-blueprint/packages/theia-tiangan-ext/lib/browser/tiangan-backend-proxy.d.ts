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
export declare class TianganBackendProxy {
    getAgents(): Promise<TianganAgent[]>;
    getTopology(): Promise<any>;
    getLifecycle(): Promise<any>;
    getEcosystemState(): Promise<EcosystemState>;
    restartAgent(id: string): Promise<void>;
    pingAgent(id: string): Promise<void>;
}
//# sourceMappingURL=tiangan-backend-proxy.d.ts.map