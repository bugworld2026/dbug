import { ReactWidget } from '@theia/core/lib/browser/widgets/react-widget';
import { injectable, postConstruct } from '@theia/core/shared/inversify';
import * as React from '@theia/core/shared/react';
import { Message } from '@theia/core/shared/@lumino/messaging';

@injectable()
export class TianganDashboardWidget extends ReactWidget {
    static readonly ID = 'tiangan:dashboard';
    static readonly LABEL = 'Tiangan Dashboard';

    private healthScore: number = 0;
    private healthState: string = 'Connecting...';
    private nodes: any[] = [];
    private edges: any[] = [];
    private eventSource: EventSource | null = null;

    @postConstruct()
    protected async init(): Promise<void> {
        this.id = TianganDashboardWidget.ID;
        this.title.label = TianganDashboardWidget.LABEL;
        this.title.caption = TianganDashboardWidget.LABEL;
        this.title.closable = true;
        this.title.iconClass = 'fa fa-chart-line';

        this.connectSSE();
        this.update();
    }

    private connectSSE(): void {
        this.eventSource = new EventSource('http://localhost:3001/events');
        
        this.eventSource.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                this.healthScore = data.score;
                this.healthState = data.state;
                this.nodes = data.topology.nodes || [];
                this.edges = data.topology.edges || [];
                this.update();
            } catch (e) {
                console.error('Failed to parse SSE data', e);
            }
        };

        this.eventSource.onerror = () => {
            this.healthState = 'Disconnected';
            this.update();
        };
    }

    protected render(): React.ReactNode {
        const containerStyle: React.CSSProperties = { padding: '20px', color: 'var(--theia-foreground)', backgroundColor: 'var(--theia-editor-background)', height: '100%' };
        const headerStyle: React.CSSProperties = { borderBottom: '1px solid var(--theia-widget-shadow)', paddingBottom: '10px' };
        const flexStyle: React.CSSProperties = { display: 'flex', gap: '20px', marginBottom: '20px' };
        const statBoxStyle: React.CSSProperties = { background: 'var(--theia-widget-shadow)', padding: '15px', borderRadius: '8px', textAlign: 'center', minWidth: '150px' };
        const scoreStyle: React.CSSProperties = { fontSize: '2.5em', fontWeight: 'bold', color: this.healthState === 'optimal' ? '#4ec9b0' : '#f44336' };
        const stateStyle: React.CSSProperties = { fontSize: '1.2em', color: 'var(--theia-descriptionForeground)' };
        const topologyBoxStyle: React.CSSProperties = { background: 'var(--theia-widget-shadow)', padding: '20px', borderRadius: '8px' };
        const nodesGridStyle: React.CSSProperties = { display: 'flex', flexWrap: 'wrap', gap: '10px' };
        const edgesStyle: React.CSSProperties = { marginTop: '20px', color: 'var(--theia-descriptionForeground)' };

        return React.createElement('div', { style: containerStyle },
            React.createElement('h2', { style: headerStyle }, 'Tiangan Ecosystem Monitor'),
            React.createElement('div', { style: flexStyle },
                React.createElement('div', { style: statBoxStyle },
                    React.createElement('div', { style: scoreStyle }, this.healthScore),
                    React.createElement('div', { style: stateStyle }, this.healthState.toUpperCase())
                )
            ),
            React.createElement('div', { style: topologyBoxStyle },
                React.createElement('h3', null, 'Active Topology'),
                React.createElement('div', { style: nodesGridStyle },
                    this.nodes.map((node: any) => 
                        React.createElement('div', {
                            key: node.id,
                            style: {
                                background: node.status === 'healthy' ? '#4ec9b0' : '#f44336',
                                color: node.status === 'healthy' ? '#1e1e1e' : '#fff',
                                padding: '10px 20px',
                                borderRadius: '20px',
                                fontWeight: 'bold'
                            }
                        }, node.name)
                    )
                ),
                this.edges.length > 0 ? React.createElement('div', { style: edgesStyle },
                    this.edges.map((edge: any, idx: number) =>
                        React.createElement('div', { key: idx }, `⟷ ${edge.source} linked to ${edge.target}`)
                    )
                ) : null
            )
        );
    }

    protected onAfterDetach(msg: Message): void {
        super.onAfterDetach(msg);
        if (this.eventSource) {
            this.eventSource.close();
        }
    }
}