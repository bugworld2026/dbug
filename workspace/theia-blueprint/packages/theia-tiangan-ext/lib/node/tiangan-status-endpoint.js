"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TianganStatusEndpoint = void 0;
const inversify_1 = require("@theia/core/shared/inversify");
let TianganStatusEndpoint = class TianganStatusEndpoint {
    configure(app) {
        app.get('/tiangan/status', (_req, res) => {
            res.json({
                backend: "Tiangan backend is alive and responding.",
                backendOk: true,
                widget: true,
                command: true,
                menu: true
            });
        });
        app.post('/tiangan/register', (req, res) => {
            const { agentId, role, endpoints } = req.body;
            console.log(`[Tiangan] Agent registered: ${agentId} (${role})`);
            res.json({ status: 'registered', agentId, timestamp: new Date().toISOString() });
        });
        console.log("[Tiangan] Status and Registration endpoints configured.");
    }
};
exports.TianganStatusEndpoint = TianganStatusEndpoint;
exports.TianganStatusEndpoint = TianganStatusEndpoint = __decorate([
    (0, inversify_1.injectable)()
], TianganStatusEndpoint);
//# sourceMappingURL=tiangan-status-endpoint.js.map