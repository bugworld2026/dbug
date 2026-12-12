"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const inversify_1 = require("@theia/core/shared/inversify");
const browser_1 = require("@theia/core/lib/browser");
const common_1 = require("@theia/core/lib/common");
const tiangan_widget_1 = require("./tiangan-widget");
const audit_dashboard_widget_1 = require("./audit-dashboard-widget"); // PHASE 6.7: Added
const tiangan_frontend_commands_1 = require("./tiangan-frontend-commands");
const tiangan_frontend_menu_1 = require("./tiangan-frontend-menu");
const tiangan_backend_proxy_1 = require("./tiangan-backend-proxy");
exports.default = new inversify_1.ContainerModule(bind => {
    // 1. Bind the Backend Proxy (Singleton for shared state/connections)
    bind(tiangan_backend_proxy_1.TianganBackendProxy).toSelf().inSingletonScope();
    // 2. Bind the Widgets
    bind(tiangan_widget_1.TianganWidget).toSelf();
    bind(audit_dashboard_widget_1.AuditDashboardWidget).toSelf(); // PHASE 6.7: Added
    // 3. Register the Widget Factories (Required for Theia to manage widget lifecycle)
    bind(browser_1.WidgetFactory).toDynamicValue(ctx => ({
        id: tiangan_widget_1.TianganWidget.ID,
        createWidget: () => ctx.container.get(tiangan_widget_1.TianganWidget)
    })).inSingletonScope();
    // PHASE 6.7: Added Audit Dashboard Widget Factory
    bind(browser_1.WidgetFactory).toDynamicValue(ctx => ({
        id: audit_dashboard_widget_1.AuditDashboardWidget.ID,
        createWidget: () => ctx.container.get(audit_dashboard_widget_1.AuditDashboardWidget)
    })).inSingletonScope();
    // 4. Bind Commands
    bind(tiangan_frontend_commands_1.TianganCommandContribution).toSelf().inSingletonScope();
    bind(common_1.CommandContribution).toService(tiangan_frontend_commands_1.TianganCommandContribution);
    // 5. Bind Menus
    bind(tiangan_frontend_menu_1.TianganMenuContribution).toSelf().inSingletonScope();
    bind(common_1.MenuContribution).toService(tiangan_frontend_menu_1.TianganMenuContribution);
    // 6. Frontend Application Contribution (Startup Logic)
    bind(browser_1.FrontendApplicationContribution).toDynamicValue(ctx => ({
        onStart(app) {
            console.log('[Tiangan] Frontend module initialized and ready.');
        }
    })).inSingletonScope();
});
//# sourceMappingURL=tiangan-frontend-module.js.map