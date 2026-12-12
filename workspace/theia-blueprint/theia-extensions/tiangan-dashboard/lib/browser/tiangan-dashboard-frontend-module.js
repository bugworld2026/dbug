"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TianganDashboardFrontendModule = void 0;
const inversify_1 = require("@theia/core/shared/inversify");
const browser_1 = require("@theia/core/lib/browser");
const common_1 = require("@theia/core/lib/common");
const tiangan_dashboard_widget_1 = require("./tiangan-dashboard-widget");
const tiangan_dashboard_contribution_1 = require("./tiangan-dashboard-contribution");
exports.TianganDashboardFrontendModule = new inversify_1.ContainerModule(bind => {
    // Bind the widget
    bind(tiangan_dashboard_widget_1.TianganDashboardWidget).toSelf();
    // Register as a widget factory
    bind(browser_1.WidgetFactory).toDynamicValue(ctx => ({
        id: tiangan_dashboard_widget_1.TianganDashboardWidget.ID,
        createWidget: () => ctx.container.get(tiangan_dashboard_widget_1.TianganDashboardWidget)
    })).inSingletonScope();
    // Bind the contribution and wire it to Theia's command/menu systems
    bind(tiangan_dashboard_contribution_1.TianganDashboardContribution).toSelf().inSingletonScope();
    bind(common_1.CommandContribution).toService(tiangan_dashboard_contribution_1.TianganDashboardContribution);
    bind(common_1.MenuContribution).toService(tiangan_dashboard_contribution_1.TianganDashboardContribution);
});
exports.default = exports.TianganDashboardFrontendModule;
//# sourceMappingURL=tiangan-dashboard-frontend-module.js.map