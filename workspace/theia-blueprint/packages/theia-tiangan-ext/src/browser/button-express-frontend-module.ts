import { ContainerModule } from '@theia/core/shared/inversify';
import { WidgetFactory, WidgetManager, ApplicationShell } from '@theia/core/lib/browser';
import { ButtonExpressPanel } from './button-express-panel';
import { CommandContribution, CommandRegistry, MenuContribution, MenuModelRegistry } from '@theia/core/lib/common';
import { CommonMenus } from '@theia/core/lib/browser/common-frontend-contribution';

export const ButtonExpressFrontendModule = new ContainerModule(bind => {
    // 1. Bind the widget class
    bind(ButtonExpressPanel).toSelf();
    
    // 2. Register as a widget factory so the WidgetManager can instantiate it by ID
    bind(WidgetFactory).toDynamicValue(ctx => ({
        id: ButtonExpressPanel.ID,
        createWidget: () => ctx.container.get<ButtonExpressPanel>(ButtonExpressPanel)
    })).inSingletonScope();

    // 3. Command contribution to trigger the widget opening
    bind(CommandContribution).toDynamicValue(ctx => ({
        registerCommands(registry: CommandRegistry): void {
            registry.registerCommand({
                id: 'buttonExpress.open',
                label: 'Button Express Panel'
            }, {
                execute: async () => {
                    const widgetManager = ctx.container.get<WidgetManager>(WidgetManager);
                    const shell = ctx.container.get<ApplicationShell>(ApplicationShell);
                    
                    // Get or create the widget instance
                    const widget = await widgetManager.getOrCreateWidget(ButtonExpressPanel.ID);
                    
                    // Add to the right area of the application shell and activate it
                    if (!widget.isAttached) {
                        shell.addWidget(widget, { area: 'right' });
                    }
                    shell.activateWidget(widget.id);
                }
            });
        }
    })).inSingletonScope();

    // 4. Menu contribution to add the command to the "View" menu
    bind(MenuContribution).toDynamicValue(ctx => ({
        registerMenus(menus: MenuModelRegistry): void {
            menus.registerMenuAction(CommonMenus.VIEW_VIEWS, {
                commandId: 'buttonExpress.open',
                label: 'Button Express',
                order: '5'
            });
        }
    })).inSingletonScope();
});

export default ButtonExpressFrontendModule;