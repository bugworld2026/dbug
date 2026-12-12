import { Command, CommandContribution, CommandRegistry, MenuContribution, MenuModelRegistry } from '@theia/core/lib/common';
import { WidgetManager, ApplicationShell } from '@theia/core/lib/browser';
export declare namespace TianganDashboardCommands {
    const OPEN: Command;
}
export declare class TianganDashboardContribution implements CommandContribution, MenuContribution {
    protected readonly widgetManager: WidgetManager;
    protected readonly shell: ApplicationShell;
    registerCommands(commands: CommandRegistry): void;
    registerMenus(menus: MenuModelRegistry): void;
}
//# sourceMappingURL=tiangan-dashboard-contribution.d.ts.map