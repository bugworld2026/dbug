import { ReactWidget } from '@theia/core/lib/browser';
import React from '@theia/core/shared/react';
export declare const AUDIT_DASHBOARD_WIDGET_ID = "audit-dashboard-widget";
export declare class AuditDashboardWidget extends ReactWidget {
    static readonly ID = "audit-dashboard-widget";
    static readonly LABEL = "Audit Dashboard";
    private entries;
    private loading;
    protected init(): void;
    protected onActivateRequest(msg: any): void;
    private fetchAudit;
    protected render(): React.ReactNode;
}
//# sourceMappingURL=audit-dashboard-widget.d.ts.map