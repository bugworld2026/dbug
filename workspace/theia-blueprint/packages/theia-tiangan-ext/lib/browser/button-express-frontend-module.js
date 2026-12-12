"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ButtonExpressFrontendModule = void 0;
const inversify_1 = require("@theia/core/shared/inversify");
const browser_1 = require("@theia/core/lib/browser");
const button_express_panel_1 = require("./button-express-panel");
const common_1 = require("@theia/core/lib/common");
const common_frontend_contribution_1 = require("@theia/core/lib/browser/common-frontend-contribution");
exports.ButtonExpressFrontendModule = new inversify_1.ContainerModule(bind => {
    // 1. Bind the widget class
    bind(button_express_panel_1.ButtonExpressPanel).toSelf();
    // 2. Register as a widget factory so the WidgetManager can instantiate it by ID
    bind(browser_1.WidgetFactory).toDynamicValue(ctx => ({
        id: button_express_panel_1.ButtonExpressPanel.ID,
        createWidget: () => ctx.container.get(button_express_panel_1.ButtonExpressPanel)
    })).inSingletonScope();
    // 3. Command contribution to trigger the widget opening
    bind(common_1.CommandContribution).toDynamicValue(ctx => ({
        registerCommands(registry) {
            registry.registerCommand({
                id: 'buttonExpress.open',
                label: 'Button Express Panel'
            }, {
                execute: async () => {
                    const widgetManager = ctx.container.get(browser_1.WidgetManager);
                    const shell = ctx.container.get(browser_1.ApplicationShell);
                    // Get or create the widget instance
                    const widget = await widgetManager.getOrCreateWidget(button_express_panel_1.ButtonExpressPanel.ID);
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
    bind(common_1.MenuContribution).toDynamicValue(ctx => ({
        registerMenus(menus) {
            menus.registerMenuAction(common_frontend_contribution_1.CommonMenus.VIEW_VIEWS, {
                commandId: 'buttonExpress.open',
                label: 'Button Express',
                order: '5'
            });
        }
    })).inSingletonScope();
});
exports.default = exports.ButtonExpressFrontendModule;
//# sourceMappingURL=button-express-frontend-module.js.map