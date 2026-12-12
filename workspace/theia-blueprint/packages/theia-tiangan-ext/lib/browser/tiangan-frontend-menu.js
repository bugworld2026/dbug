"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TianganMenuContribution = void 0;
const inversify_1 = require("@theia/core/shared/inversify");
const browser_1 = require("@theia/core/lib/browser");
const tiangan_frontend_commands_1 = require("./tiangan-frontend-commands");
let TianganMenuContribution = class TianganMenuContribution {
    registerMenus(menus) {
        menus.registerMenuAction(browser_1.CommonMenus.VIEW, {
            commandId: tiangan_frontend_commands_1.TianganCommands.OPEN_ORCHESTRATION_PANEL.id,
            label: tiangan_frontend_commands_1.TianganCommands.OPEN_ORCHESTRATION_PANEL.label
        });
    }
};
exports.TianganMenuContribution = TianganMenuContribution;
exports.TianganMenuContribution = TianganMenuContribution = __decorate([
    (0, inversify_1.injectable)()
], TianganMenuContribution);
//# sourceMappingURL=tiangan-frontend-menu.js.map