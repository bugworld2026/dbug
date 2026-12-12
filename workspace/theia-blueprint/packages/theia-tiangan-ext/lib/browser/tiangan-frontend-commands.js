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
exports.TianganCommandContribution = exports.TianganCommands = void 0;
const inversify_1 = require("@theia/core/shared/inversify");
const common_1 = require("@theia/core/lib/common");
const widget_manager_1 = require("@theia/core/lib/browser/widget-manager");
const application_shell_1 = require("@theia/core/lib/browser/shell/application-shell");
const tiangan_widget_1 = require("./tiangan-widget");
const tiangan_backend_proxy_1 = require("./tiangan-backend-proxy");
var TianganCommands;
(function (TianganCommands) {
    TianganCommands.OPEN_ORCHESTRATION_PANEL = {
        id: 'tiangan.openOrchestrationPanel',
        label: 'Tiangan: Open Orchestration Panel'
    };
    TianganCommands.REFRESH_TOPOLOGY = {
        id: 'tiangan.refreshTopology',
        label: 'Tiangan: Refresh Topology'
    };
    TianganCommands.RESTART_CORE = {
        id: 'tiangan.restartTianganCore',
        label: 'Tiangan: Restart Tiangan Core'
    };
})(TianganCommands || (exports.TianganCommands = TianganCommands = {}));
let TianganCommandContribution = class TianganCommandContribution {
    registerCommands(commands) {
        commands.registerCommand(TianganCommands.OPEN_ORCHESTRATION_PANEL, {
            execute: async () => {
                try {
                    const widget = await this.widgetManager.getOrCreateWidget(tiangan_widget_1.TianganWidget.ID);
                    this.shell.addWidget(widget, { area: 'main' });
                    this.shell.activateWidget(widget.id);
                    this.tianganWidget.openOrchestrationPanel();
                }
                catch (error) {
                    this.messageService.error(`Failed to open Tiangan widget: ${error}`);
                }
            }
        });
        commands.registerCommand(TianganCommands.REFRESH_TOPOLOGY, {
            execute: async () => {
                try {
                    await this.tianganWidget.refreshTopology();
                    this.messageService.info('Topology refreshed successfully.');
                }
                catch (error) {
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
                }
                catch (error) {
                    this.messageService.error(`Failed to restart tiangan-core: ${error}`);
                }
            }
        });
    }
};
exports.TianganCommandContribution = TianganCommandContribution;
__decorate([
    (0, inversify_1.inject)(widget_manager_1.WidgetManager),
    __metadata("design:type", widget_manager_1.WidgetManager)
], TianganCommandContribution.prototype, "widgetManager", void 0);
__decorate([
    (0, inversify_1.inject)(common_1.MessageService),
    __metadata("design:type", common_1.MessageService)
], TianganCommandContribution.prototype, "messageService", void 0);
__decorate([
    (0, inversify_1.inject)(application_shell_1.ApplicationShell),
    __metadata("design:type", application_shell_1.ApplicationShell)
], TianganCommandContribution.prototype, "shell", void 0);
__decorate([
    (0, inversify_1.inject)(tiangan_backend_proxy_1.TianganBackendProxy),
    __metadata("design:type", tiangan_backend_proxy_1.TianganBackendProxy)
], TianganCommandContribution.prototype, "backendProxy", void 0);
__decorate([
    (0, inversify_1.inject)(tiangan_widget_1.TianganWidget),
    __metadata("design:type", tiangan_widget_1.TianganWidget)
], TianganCommandContribution.prototype, "tianganWidget", void 0);
exports.TianganCommandContribution = TianganCommandContribution = __decorate([
    (0, inversify_1.injectable)()
], TianganCommandContribution);
//# sourceMappingURL=tiangan-frontend-commands.js.map