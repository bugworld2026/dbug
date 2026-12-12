import { inject, injectable } from '@theia/core/shared/inversify';
import { Command, CommandContribution, CommandRegistry, MessageService } from '@theia/core/lib/common';
import { WidgetManager } from '@theia/core/lib/browser/widget-manager';
import { ApplicationShell } from '@theia/core/lib/browser/shell/application-shell';
import { TianganWidget } from './tiangan-widget';
import { TianganBackendProxy } from './tiangan-backend-proxy';

export namespace TianganCommands {
    export const OPEN_ORCHESTRATION_PANEL: Command = {
        id: 'tiangan.openOrchestrationPanel',
        label: 'Tiangan: Open Orchestration Panel'
    };
    export const REFRESH_TOPOLOGY: Command = {
        id: 'tiangan.refreshTopology',
        label: 'Tiangan: Refresh Topology'
    };
    export const RESTART_CORE: Command = {
        id: 'tiangan.restartTianganCore',
        label: 'Tiangan: Restart Tiangan Core'
    };
}

@injectable()
export class TianganCommandContribution implements CommandContribution {
    @inject(WidgetManager)
    protected readonly widgetManager!: WidgetManager;

    @inject(MessageService)
    protected readonly messageService!: MessageService;

    @inject(ApplicationShell)
    protected readonly shell!: ApplicationShell;

    @inject(TianganBackendProxy)
    protected readonly backendProxy!: TianganBackendProxy;

    @inject(TianganWidget)
    protected readonly tianganWidget!: TianganWidget;

    registerCommands(commands: CommandRegistry): void {
        commands.registerCommand(TianganCommands.OPEN_ORCHESTRATION_PANEL, {
            execute: async () => {
                try {
                    const widget = await this.widgetManager.getOrCreateWidget(TianganWidget.ID);
                    this.shell.addWidget(widget, { area: 'main' });
                    this.shell.activateWidget(widget.id);
                    this.tianganWidget.openOrchestrationPanel();
                } catch (error) {
                    this.messageService.error(`Failed to open Tiangan widget: ${error}`);
                }
            }
        });

        commands.registerCommand(TianganCommands.REFRESH_TOPOLOGY, {
            execute: async () => {
                try {
                    await this.tianganWidget.refreshTopology();
                    this.messageService.info('Topology refreshed successfully.');
                } catch (error) {
                    this.messageService.error(`Failed to refresh topology: ${error}`);
                }
            }
        });

        commands.registerCommand(TianganCommands.RESTART_CORE, {
            execute: async () => {
                try {
                    await this.backendProxy.restartAgent('tiangan-core');
                    this.messageService.info('Restart command sent to tiangan-core.');
                    setTimeout(() => this.tianganWidget.refreshData(), 1500);
                } catch (error) {
                    this.messageService.error(`Failed to restart tiangan-core: ${error}`);
                }
            }
        });
    }
}