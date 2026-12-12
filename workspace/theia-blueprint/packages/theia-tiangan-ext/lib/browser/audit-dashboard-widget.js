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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var AuditDashboardWidget_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditDashboardWidget = exports.AUDIT_DASHBOARD_WIDGET_ID = void 0;
const inversify_1 = require("@theia/core/shared/inversify");
const browser_1 = require("@theia/core/lib/browser");
const react_1 = __importDefault(require("@theia/core/shared/react"));
exports.AUDIT_DASHBOARD_WIDGET_ID = 'audit-dashboard-widget';
let AuditDashboardWidget = AuditDashboardWidget_1 = class AuditDashboardWidget extends browser_1.ReactWidget {
    constructor() {
        super(...arguments);
        this.entries = [];
        this.loading = false;
    }
    init() {
        this.id = AuditDashboardWidget_1.ID;
        this.title.label = AuditDashboardWidget_1.LABEL;
        this.title.caption = AuditDashboardWidget_1.LABEL;
        this.title.closable = true;
        this.title.iconClass = 'fa fa-database';
        this.fetchAudit();
    }
    onActivateRequest(msg) {
        super.onActivateRequest(msg);
        this.fetchAudit();
    }
    async fetchAudit() {
        this.loading = true;
        this.update();
        try {
            const res = await fetch('http://localhost:3004/bbc-book/audit-log?limit=50');
            const json = await res.json();
            this.entries = json.entries || [];
        }
        catch (err) {
            console.error('Audit fetch failed:', err);
        }
        this.loading = false;
        this.update();
    }
    render() {
        const h = react_1.default.createElement;
        const rows = this.entries.map((e) => {
            const isTriad = (e.governance_triad || []).some((m) => m.identity === e.actor_identity);
            const isGuest = (e.guest_registry || []).some((m) => m.identity === e.actor_identity);
            const roleColor = isTriad ? '#00ff00' : isGuest ? '#ffaa00' : '#888888';
            const roleName = isTriad ? 'Triad' : isGuest ? 'Guest' : 'Unknown';
            const bsColor = e.bugswitch_mode === 'OFF' ? '#00ff00' : '#ff5555';
            return h('tr', { key: e.id, style: { borderBottom: '1px solid #333' } }, h('td', { style: { padding: '8px' } }, e.id), h('td', { style: { padding: '8px', fontFamily: 'monospace' } }, e.event_type), h('td', { style: { padding: '8px', fontFamily: 'monospace' } }, e.actor_identity), h('td', { style: { padding: '8px', color: roleColor, fontWeight: 'bold' } }, roleName), h('td', { style: { padding: '8px', color: bsColor } }, e.bugswitch_mode), h('td', { style: { padding: '8px' } }, String(e.ata_state)));
        });
        return h('div', { style: { padding: '16px', fontFamily: 'Segoe UI, sans-serif', color: '#cccccc', height: '100%', overflowY: 'auto' } }, h('h2', { style: { color: '#00ffcc', borderBottom: '1px solid #444', paddingBottom: '10px' } }, 'BBC BOOK — Audit Dashboard'), h('button', {
            onClick: () => this.fetchAudit(),
            disabled: this.loading,
            style: { marginBottom: '12px', padding: '8px 16px', background: this.loading ? '#555' : '#007acc', color: 'white', border: 'none', borderRadius: '4px', cursor: this.loading ? 'not-allowed' : 'pointer' }
        }, this.loading ? 'Loading...' : '🔄 Refresh'), h('table', { style: { width: '100%', borderCollapse: 'collapse', fontSize: '0.9em' } }, h('thead', null, h('tr', { style: { background: '#252526', color: '#00ffcc' } }, h('th', { style: { padding: '8px', textAlign: 'left', borderBottom: '1px solid #444' } }, 'ID'), h('th', { style: { padding: '8px', textAlign: 'left', borderBottom: '1px solid #444' } }, 'Event'), h('th', { style: { padding: '8px', textAlign: 'left', borderBottom: '1px solid #444' } }, 'Actor'), h('th', { style: { padding: '8px', textAlign: 'left', borderBottom: '1px solid #444' } }, 'Role'), h('th', { style: { padding: '8px', textAlign: 'left', borderBottom: '1px solid #444' } }, 'BUGSWITCH'), h('th', { style: { padding: '8px', textAlign: 'left', borderBottom: '1px solid #444' } }, 'ATA'))), h('tbody', null, rows.length > 0 ? rows : [
            h('tr', { key: 'empty' }, h('td', { colSpan: 6, style: { padding: '8px', textAlign: 'center', color: '#888' } }, 'No audit entries found.'))
        ])));
    }
};
exports.AuditDashboardWidget = AuditDashboardWidget;
AuditDashboardWidget.ID = exports.AUDIT_DASHBOARD_WIDGET_ID;
AuditDashboardWidget.LABEL = 'Audit Dashboard';
__decorate([
    (0, inversify_1.postConstruct)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AuditDashboardWidget.prototype, "init", null);
exports.AuditDashboardWidget = AuditDashboardWidget = AuditDashboardWidget_1 = __decorate([
    (0, inversify_1.injectable)()
], AuditDashboardWidget);
//# sourceMappingURL=audit-dashboard-widget.js.map