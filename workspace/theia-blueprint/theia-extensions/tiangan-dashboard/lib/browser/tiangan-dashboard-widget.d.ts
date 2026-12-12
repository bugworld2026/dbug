import { ReactWidget } from '@theia/core/lib/browser/widgets/react-widget';
import * as React from '@theia/core/shared/react';
import { Message } from '@theia/core/shared/@lumino/messaging';
export declare class TianganDashboardWidget extends ReactWidget {
    static readonly ID = "tiangan:dashboard";
    static readonly LABEL = "Tiangan Dashboard";
    private healthScore;
    private healthState;
    private nodes;
    private edges;
    private eventSource;
    protected init(): Promise<void>;
    private connectSSE;
    protected render(): React.ReactNode;
    protected onAfterDetach(msg: Message): void;
}
//# sourceMappingURL=tiangan-dashboard-widget.d.ts.map