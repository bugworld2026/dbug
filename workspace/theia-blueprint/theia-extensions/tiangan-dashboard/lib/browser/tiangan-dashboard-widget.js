"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var TianganDashboardWidget_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TianganDashboardWidget = void 0;
const react_widget_1 = require("@theia/core/lib/browser/widgets/react-widget");
const inversify_1 = require("@theia/core/shared/inversify");
const React = require("@theia/core/shared/react");
let TianganDashboardWidget = TianganDashboardWidget_1 = class TianganDashboardWidget extends react_widget_1.ReactWidget {
    constructor() {
        super(...arguments);
        this.healthScore = 0;
        this.healthState = 'Connecting...';
        this.nodes = [];
        this.edges = [];
        this.eventSource = null;
    }
    async init() {
        this.id = TianganDashboardWidget_1.ID;
        this.title.label = TianganDashboardWidget_1.LABEL;
        this.title.caption = TianganDashboardWidget_1.LABEL;
        this.title.closable = true;
        this.title.iconClass = 'fa fa-chart-line';
        this.connectSSE();
        this.update();
    }
    connectSSE() {
        this.eventSource = new EventSource('http://localhost:3001/events');
        this.eventSource.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                this.healthScore = data.score;
                this.healthState = data.state;
                this.nodes = data.topology.nodes || [];
                this.edges = data.topology.edges || [];
                this.update();
            }
            catch (e) {
                console.error('Failed to parse SSE data', e);
            }
        };
        this.eventSource.onerror = () => {
            this.healthState = 'Disconnected';
            this.update();
        };
    }
    render() {
        const containerStyle = { padding: '20px', color: 'var(--theia-foreground)', backgroundColor: 'var(--theia-editor-background)', height: '100%' };
        const headerStyle = { borderBottom: '1px solid var(--theia-widget-shadow)', paddingBottom: '10px' };
        const flexStyle = { display: 'flex', gap: '20px', marginBottom: '20px' };
        const statBoxStyle = { background: 'var(--theia-widget-shadow)', padding: '15px', borderRadius: '8px', textAlign: 'center', minWidth: '150px' };
        const scoreStyle = { fontSize: '2.5em', fontWeight: 'bold', color: this.healthState === 'optimal' ? '#4ec9b0' : '#f44336' };
        const stateStyle = { fontSize: '1.2em', color: 'var(--theia-descriptionForeground)' };
        const topologyBoxStyle = { background: 'var(--theia-widget-shadow)', padding: '20px', borderRadius: '8px' };
        const nodesGridStyle = { display: 'flex', flexWrap: 'wrap', gap: '10px' };
        const edgesStyle = { marginTop: '20px', color: 'var(--theia-descriptionForeground)' };
        return React.createElement('div', { style: containerStyle }, React.createElement('h2', { style: headerStyle }, 'Tiangan Ecosystem Monitor'), React.createElement('div', { style: flexStyle }, React.createElement('div', { style: statBoxStyle }, React.createElement('div', { style: scoreStyle }, this.healthScore), React.createElement('div', { style: stateStyle }, this.healthState.toUpperCase()))), React.createElement('div', { style: topologyBoxStyle }, React.createElement('h3', null, 'Active Topology'), React.createElement('div', { style: nodesGridStyle }, this.nodes.map((node) => React.createElement('div', {
            key: node.id,
            style: {
                background: node.status === 'healthy' ? '#4ec9b0' : '#f44336',
                color: node.status === 'healthy' ? '#1e1e1e' : '#fff',
                padding: '10px 20px',
                borderRadius: '20px',
                fontWeight: 'bold'
            }
        }, node.name))), this.edges.length > 0 ? React.createElement('div', { style: edgesStyle }, this.edges.map((edge, idx) => React.createElement('div', { key: idx }, `⟷ ${edge.source} linked to ${edge.target}`))) : null));
    }
    onAfterDetach(msg) {
        super.onAfterDetach(msg);
        if (this.eventSource) {
            this.eventSource.close();
        }
    }
};
exports.TianganDashboardWidget = TianganDashboardWidget;
TianganDashboardWidget.ID = 'tiangan:dashboard';
TianganDashboardWidget.LABEL = 'Tiangan Dashboard';
__decorate([
    (0, inversify_1.postConstruct)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TianganDashboardWidget.prototype, "init", null);
exports.TianganDashboardWidget = TianganDashboardWidget = TianganDashboardWidget_1 = __decorate([
    (0, inversify_1.injectable)()
], TianganDashboardWidget);
//# sourceMappingURL=tiangan-dashboard-widget.js.map