import React from '@theia/core/shared/react';
export interface TopologyAgent {
    id: string;
    name: string;
    port: number;
    status: string;
    capabilities: string[];
}
interface TopologyRendererProps {
    agents: TopologyAgent[] | any;
}
export declare class TianganTopologyRenderer {
    static render(props: TopologyRendererProps): React.ReactNode;
}
export {};
//# sourceMappingURL=tiangan-topology-renderer.d.ts.map