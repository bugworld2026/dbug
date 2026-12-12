import { Command, CommandContribution, CommandRegistry, MessageService } from '@theia/core/lib/common';
import { WidgetManager } from '@theia/core/lib/browser/widget-manager';
import { ApplicationShell } from '@theia/core/lib/browser/shell/application-shell';
import { TianganWidget } from './tiangan-widget';
import { TianganBackendProxy } from './tiangan-backend-proxy';
export declare namespace TianganCommands {
    const OPEN_ORCHESTRATION_PANEL: Command;
    const REFRESH_TOPOLOGY: Command;
    const RESTART_CORE: Command;
}
export declare class TianganCommandContribution implements CommandContribution {
    protected readonly widgetManager: WidgetManager;
    protected readonly messageService: MessageService;
    protected readonly shell: ApplicationShell;
    protected readonly backendProxy: TianganBackendProxy;
    protected readonly tianganWidget: TianganWidget;
    registerCommands(commands: CommandRegistry): void;
}
//# sourceMappingURL=tiangan-frontend-commands.d.ts.map