"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.TianganProxyContribution = void 0;
const inversify_1 = require("@theia/core/shared/inversify");
const backend_application_1 = require("@theia/core/lib/node/backend-application");
const axios = __importStar(require("axios"));
let TianganProxyContribution = class TianganProxyContribution {
    configure(app) {
        // ==========================================
        // EXISTING TIANGAN PROXY ROUTES (tiangan-core: 2001)
        // ==========================================
        app.get('/services/tiangan-proxy/agents', async (req, res) => {
            try {
                const result = await axios.default.get('http://localhost:2001/agents');
                res.json(result.data);
            }
            catch (err) {
                res.status(500).json({ error: 'Agent fetch failed', details: err.message });
            }
        });
        app.post('/services/tiangan-proxy/agents/:id/restart', async (req, res) => {
            try {
                const result = await axios.default.post(`http://localhost:2001/agents/${req.params.id}/restart`, req.body);
                res.json(result.data);
            }
            catch (err) {
                res.status(500).json({ error: 'Agent restart failed', details: err.message });
            }
        });
        app.get('/services/tiangan-proxy/health', async (req, res) => {
            try {
                const result = await axios.default.get('http://localhost:2001/health');
                res.json(result.data);
            }
            catch (err) {
                res.status(500).json({ error: 'Health check failed', details: err.message });
            }
        });
        // ==========================================
        // SECOND FOUNDATION PROXY ROUTES (TASK-033)
        // ==========================================
        app.get('/second-foundation/bugswitch/state', async (req, res) => {
            try {
                const result = await axios.default.get('http://localhost:2005/bugswitch/state');
                res.json(result.data);
            }
            catch (err) {
                res.status(500).json({ error: 'BUGSWITCH state fetch failed', details: err.message });
            }
        });
        app.post('/second-foundation/bugswitch/toggle', async (req, res) => {
            try {
                const result = await axios.default.post('http://localhost:2005/bugswitch/toggle', req.body);
                res.json(result.data);
            }
            catch (err) {
                res.status(500).json({ error: 'BUGSWITCH toggle failed', details: err.message });
            }
        });
        app.get('/second-foundation/bbc-book/view', async (req, res) => {
            try {
                const result = await axios.default.get('http://localhost:2006/bbc-book/view');
                res.json(result.data);
            }
            catch (err) {
                res.status(500).json({ error: 'BBC BOOK view failed', details: err.message });
            }
        });
        app.post('/second-foundation/bbc-book/section/:sectionId/edit', async (req, res) => {
            try {
                const result = await axios.default.post(`http://localhost:2006/bbc-book/section/${req.params.sectionId}/edit`, req.body);
                res.json(result.data);
            }
            catch (err) {
                res.status(500).json({ error: 'BBC BOOK section edit failed', details: err.message });
            }
        });
        app.get('/second-foundation/bbc-book/versions', async (req, res) => {
            try {
                const result = await axios.default.get('http://localhost:2006/bbc-book/versions');
                res.json(result.data);
            }
            catch (err) {
                res.status(500).json({ error: 'BBC BOOK versions fetch failed', details: err.message });
            }
        });
        app.post('/second-foundation/bbc-book/restore/:versionName', async (req, res) => {
            try {
                const result = await axios.default.post(`http://localhost:2006/bbc-book/restore/${req.params.versionName}`, req.body);
                res.json(result.data);
            }
            catch (err) {
                res.status(500).json({ error: 'BBC BOOK restore failed', details: err.message });
            }
        });
        // ==========================================
        // HEALTH ORCHESTRATOR & ORCHESTRATOR HEALTH ROUTES (ADDED)
        // ==========================================
        app.get('/services/health-orchestrator/health', async (req, res) => {
            try {
                const result = await axios.default.get('http://localhost:2011/health');
                res.json(result.data);
            }
            catch (err) {
                res.status(500).json({ error: 'Health Orchestrator check failed', details: err.message });
            }
        });
        app.get('/services/orchestrator/health', async (req, res) => {
            try {
                const result = await axios.default.get('http://localhost:2002/health');
                res.json(result.data);
            }
            catch (err) {
                res.status(500).json({ error: 'Orchestrator check failed', details: err.message });
            }
        });
        // ==========================================
        // BUTTON-EXPRESS PROXY ROUTES (TASK-056)
        // ==========================================
        app.get('/api/button-express/buttons', async (req, res) => {
            try {
                const result = await axios.default.get('http://localhost:2009/buttons');
                res.json(result.data);
            }
            catch (err) {
                res.status(500).json({ error: 'Button fetch failed', details: err.message });
            }
        });
    }
};
exports.TianganProxyContribution = TianganProxyContribution;
exports.TianganProxyContribution = TianganProxyContribution = __decorate([
    (0, inversify_1.injectable)()
], TianganProxyContribution);
exports.default = new inversify_1.ContainerModule(bind => {
    bind(TianganProxyContribution).toSelf().inSingletonScope();
    bind(backend_application_1.BackendApplicationContribution).toService(TianganProxyContribution);
});
//# sourceMappingURL=tiangan-backend-main-module.js.map