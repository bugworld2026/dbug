import { injectable, inject } from '@theia/core/shared/inversify';
import { Command, CommandContribution, CommandRegistry, MenuContribution, MenuModelRegistry } from '@theia/core/lib/common';
import { WidgetManager, ApplicationShell } from '@theia/core/lib/browser';
import { TianganDashboardWidget } from './tiangan-dashboard-widget';
import { CommonMenus } from '@theia/core/lib/browser/common-frontend-contribution';

export namespace TianganDashboardCommands {
    export const OPEN = Command.toDefaultLocalizedCommand({
        id: 'tiangan:dashboard.open',
        label: 'Tiangan Dashboard'
    });
}

@injectable()
export class TianganDashboardContribution implements CommandContribution, MenuContribution {
    @inject(WidgetManager)
    protected readonly widgetManager: WidgetManager;

    @inject(ApplicationShell)
    protected readonly shell: ApplicationShell;

    registerCommands(commands: CommandRegistry): void {
        commands.registerCommand(TianganDashboardCommands.OPEN, {
            execute: async () => {
                const widget = await this.widgetManager.getOrCreateWidget(TianganDashboardWidget.ID);
                if (!widget.isAttached) {
                    this.shell.addWidget(widget, { area: 'main' });
                }
                this.shell.activateWidget(widget.id);
            }
        });
    }

    registerMenus(menus: MenuModelRegistry): void {
        menus.registerMenuAction(CommonMenus.VIEW_VIEWS, {
            commandId: TianganDashboardCommands.OPEN.id,
            label: TianganDashboardCommands.OPEN.label,
            order: '1'
        });
    }
}