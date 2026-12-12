import { injectable, postConstruct } from '@theia/core/shared/inversify';
import { ReactWidget } from '@theia/core/lib/browser';
import React from '@theia/core/shared/react';

export const AUDIT_DASHBOARD_WIDGET_ID = 'audit-dashboard-widget';

@injectable()
export class AuditDashboardWidget extends ReactWidget {
    static readonly ID = AUDIT_DASHBOARD_WIDGET_ID;
    static readonly LABEL = 'Audit Dashboard';

    private entries: any[] = [];
    private loading: boolean = false;

    @postConstruct()
    protected init(): void {
        this.id = AuditDashboardWidget.ID;
        this.title.label = AuditDashboardWidget.LABEL;
        this.title.caption = AuditDashboardWidget.LABEL;
        this.title.closable = true;
        this.title.iconClass = 'fa fa-database';
        this.fetchAudit();
    }

    protected override onActivateRequest(msg: any): void {
        super.onActivateRequest(msg);
        this.fetchAudit();
    }

    private async fetchAudit(): Promise<void> {
        this.loading = true;
        this.update();
        try {
            const res = await fetch('http://localhost:3004/bbc-book/audit-log?limit=50');
            const json = await res.json();
            this.entries = json.entries || [];
        } catch (err) {
            console.error('Audit fetch failed:', err);
        }
        this.loading = false;
        this.update();
    }

    protected override render(): React.ReactNode {
        const h = React.createElement;
        
        const rows = this.entries.map((e: any) => {
            const isTriad = (e.governance_triad || []).some((m: any) => m.identity === e.actor_identity);
            const isGuest = (e.guest_registry || []).some((m: any) => m.identity === e.actor_identity);
            const roleColor = isTriad ? '#00ff00' : isGuest ? '#ffaa00' : '#888888';
            const roleName = isTriad ? 'Triad' : isGuest ? 'Guest' : 'Unknown';
            const bsColor = e.bugswitch_mode === 'OFF' ? '#00ff00' : '#ff5555';

            return h('tr', { key: e.id, style: { borderBottom: '1px solid #333' } },
                h('td', { style: { padding: '8px' } }, e.id),
                h('td', { style: { padding: '8px', fontFamily: 'monospace' } }, e.event_type),
                h('td', { style: { padding: '8px', fontFamily: 'monospace' } }, e.actor_identity),
                h('td', { style: { padding: '8px', color: roleColor, fontWeight: 'bold' } }, roleName),
                h('td', { style: { padding: '8px', color: bsColor } }, e.bugswitch_mode),
                h('td', { style: { padding: '8px' } }, String(e.ata_state))
            );
        });

        return h('div', { style: { padding: '16px', fontFamily: 'Segoe UI, sans-serif', color: '#cccccc', height: '100%', overflowY: 'auto' } },
            h('h2', { style: { color: '#00ffcc', borderBottom: '1px solid #444', paddingBottom: '10px' } }, 'BBC BOOK — Audit Dashboard'),
            h('button', { 
                onClick: () => this.fetchAudit(), 
                disabled: this.loading,
                style: { marginBottom: '12px', padding: '8px 16px', background: this.loading ? '#555' : '#007acc', color: 'white', border: 'none', borderRadius: '4px', cursor: this.loading ? 'not-allowed' : 'pointer' } 
            }, this.loading ? 'Loading...' : '🔄 Refresh'),
            h('table', { style: { width: '100%', borderCollapse: 'collapse', fontSize: '0.9em' } },
                h('thead', null,
                    h('tr', { style: { background: '#252526', color: '#00ffcc' } },
                        h('th', { style: { padding: '8px', textAlign: 'left', borderBottom: '1px solid #444' } }, 'ID'),
                        h('th', { style: { padding: '8px', textAlign: 'left', borderBottom: '1px solid #444' } }, 'Event'),
                        h('th', { style: { padding: '8px', textAlign: 'left', borderBottom: '1px solid #444' } }, 'Actor'),
                        h('th', { style: { padding: '8px', textAlign: 'left', borderBottom: '1px solid #444' } }, 'Role'),
                        h('th', { style: { padding: '8px', textAlign: 'left', borderBottom: '1px solid #444' } }, 'BUGSWITCH'),
                        h('th', { style: { padding: '8px', textAlign: 'left', borderBottom: '1px solid #444' } }, 'ATA')
                    )
                ),
                h('tbody', null, rows.length > 0 ? rows : [
                    h('tr', { key: 'empty' }, h('td', { colSpan: 6, style: { padding: '8px', textAlign: 'center', color: '#888' } }, 'No audit entries found.'))
                ])
            )
        );
    }
}