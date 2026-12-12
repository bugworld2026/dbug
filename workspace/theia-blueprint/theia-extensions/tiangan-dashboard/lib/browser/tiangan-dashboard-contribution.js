"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TianganDashboardContribution = exports.TianganDashboardCommands = void 0;
const inversify_1 = require("@theia/core/shared/inversify");
const common_1 = require("@theia/core/lib/common");
const browser_1 = require("@theia/core/lib/browser");
const tiangan_dashboard_widget_1 = require("./tiangan-dashboard-widget");
const common_frontend_contribution_1 = require("@theia/core/lib/browser/common-frontend-contribution");
var TianganDashboardCommands;
(function (TianganDashboardCommands) {
    TianganDashboardCommands.OPEN = common_1.Command.toDefaultLocalizedCommand({
        id: 'tiangan:dashboard.open',
        label: 'Tiangan Dashboard'
    });
})(TianganDashboardCommands || (exports.TianganDashboardCommands = TianganDashboardCommands = {}));
let TianganDashboardContribution = class TianganDashboardContribution {
    registerCommands(commands) {
        commands.registerCommand(TianganDashboardCommands.OPEN, {
            execute: async () => {
                const widget = await this.widgetManager.getOrCreateWidget(tiangan_dashboard_widget_1.TianganDashboardWidget.ID);
                if (!widget.isAttached) {
                    this.shell.addWidget(widget, { area: 'main' });
                }
                this.shell.activateWidget(widget.id);
            }
        });
    }
    registerMenus(menus) {
        menus.registerMenuAction(common_frontend_contribution_1.CommonMenus.VIEW_VIEWS, {
            commandId: TianganDashboardCommands.OPEN.id,
            label: TianganDashboardCommands.OPEN.label,
            order: '1'
        });
    }
};
exports.TianganDashboardContribution = TianganDashboardContribution;
__decorate([
    (0, inversify_1.inject)(browser_1.WidgetManager),
    __metadata("design:type", browser_1.WidgetManager)
], TianganDashboardContribution.prototype, "widgetManager", void 0);
__decorate([
    (0, inversify_1.inject)(browser_1.ApplicationShell),
    __metadata("design:type", browser_1.ApplicationShell)
], TianganDashboardContribution.prototype, "shell", void 0);
exports.TianganDashboardContribution = TianganDashboardContribution = __decorate([
    (0, inversify_1.injectable)()
], TianganDashboardContribution);
//# sourceMappingURL=tiangan-dashboard-contribution.js.map