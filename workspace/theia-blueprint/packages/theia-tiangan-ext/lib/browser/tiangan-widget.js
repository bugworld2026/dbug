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
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var TianganWidget_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TianganWidget = exports.TIANGAN_WIDGET_ID = exports.TianganWidgetFactory = void 0;
const inversify_1 = require("@theia/core/shared/inversify");
const browser_1 = require("@theia/core/lib/browser");
const React = __importStar(require("@theia/core/shared/react"));
exports.TianganWidgetFactory = Symbol('TianganWidgetFactory');
exports.TIANGAN_WIDGET_ID = 'tiangan-widget';
let TianganWidget = TianganWidget_1 = class TianganWidget extends browser_1.ReactWidget {
    constructor() {
        super(...arguments);
        this.refreshRate = 0;
        this.agents = [];
        this.ecosystemScore = 100;
        // Phase 8 & 9 State
        this.bugswitchState = "UNKNOWN";
        this.bbcBookData = null;
        this.ataValidated = false;
        // Phase 10: Editor & Version State
        this.showBbcEditor = false;
        this.bbcEditorDraft = "";
        this.editStatus = null;
        this.selectedSectionId = null;
        this.sectionEditorContent = "";
        this.showVersionHistory = false;
        this.versions = [];
        // TASK-026: Command Dispatch State
        this.commandAgent = 'orchestrator';
        this.commandAction = 'reportHealth';
        this.commandHistory = [];
        this.isDispatching = false;
        // Triad Identity for Triple-Gate Write Model (Gate 3)
        this.triadIdentity = "adminx-";
        this.requestTimeoutMs = 10000;
    }
    init() {
        this.id = TianganWidget_1.ID;
        this.title.label = TianganWidget_1.LABEL;
        this.title.caption = TianganWidget_1.LABEL;
        this.title.closable = true;
        this.title.iconClass = 'fa fa-microchip';
        this.update();
    }
    onActivateRequest(msg) {
        super.onActivateRequest(msg);
        this.startAutoRefresh();
    }
    onBeforeDetach(msg) {
        this.stopAutoRefresh();
        super.onBeforeDetach(msg);
    }
    openOrchestrationPanel() { this.update(); }
    async refreshTopology() { await this.fetchData(); }
    async refreshData() { await this.fetchData(); }
    async fetchWithTimeout(input, init, timeoutMs = this.requestTimeoutMs) {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
        try {
            return await fetch(input, Object.assign(Object.assign({}, init), { signal: controller.signal }));
        }
        catch (e) {
            if (e.name === 'AbortError') {
                throw new Error(`Request timed out after ${timeoutMs}ms`);
            }
            throw e;
        }
        finally {
            window.clearTimeout(timeout);
        }
    }
    startAutoRefresh() {
        this.stopAutoRefresh();
        this.fetchData();
        if (this.refreshRate > 0) {
            this.refreshIntervalId = window.setInterval(() => { this.fetchData(); }, this.refreshRate);
        }
    }
    stopAutoRefresh() {
        if (this.refreshIntervalId) {
            window.clearInterval(this.refreshIntervalId);
            this.refreshIntervalId = undefined;
        }
    }
    async fetchData() {
        try {
            // 1. Fetch Agents & Ecosystem Score via Theia backend proxy
            const agentsRes = await this.fetchWithTimeout('/services/tiangan-proxy/agents');
            if (agentsRes.ok) {
                const data = await agentsRes.json();
                this.agents = data.agents || [];
                this.ecosystemScore = data.ecosystemScore || 100;
            }
            else {
                console.error(`[dbug-q] Agents fetch failed [${agentsRes.status}]:`, await agentsRes.text());
            }
            // 2. Fetch BUGSWITCH State via Theia backend proxy
            const bsRes = await this.fetchWithTimeout('/second-foundation/bugswitch/state');
            if (bsRes.ok) {
                const bsJson = await bsRes.json();
                this.bugswitchState = bsJson.state || "UNKNOWN";
            }
            else {
                console.error(`[dbug-q] BUGSWITCH state fetch failed [${bsRes.status}]:`, await bsRes.text());
            }
            // 3. Fetch BBC BOOK Data via Theia backend proxy
            const bbRes = await this.fetchWithTimeout('/second-foundation/bbc-book/view');
            if (bbRes.ok) {
                this.bbcBookData = await bbRes.json();
                console.log('[dbug-q] BBC BOOK loaded successfully:', this.bbcBookData);
            }
            else {
                console.error(`[dbug-q] BBC BOOK fetch failed [${bbRes.status}]:`, await bbRes.text());
                this.bbcBookData = null;
            }
            this.update();
        }
        catch (error) {
            console.error('[dbug-q] Failed to fetch dashboard data:', error);
        }
    }
    async toggleBugswitch() {
        if (!this.ataValidated)
            return;
        try {
            const target = this.bugswitchState === 'ON' ? 'OFF' : 'ON';
            const res = await this.fetchWithTimeout('/second-foundation/bugswitch/toggle', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ataValidated: true,
                    targetState: target,
                    timestamp: Date.now(),
                    identity: this.triadIdentity
                })
            });
            if (res.ok) {
                await this.fetchData();
            }
            else {
                const err = await res.json().catch(() => ({}));
                console.error(`[dbug-q] BUGSWITCH toggle failed [${res.status}]:`, err);
            }
        }
        catch (error) {
            console.error('[dbug-q] BUGSWITCH toggle network error:', error);
        }
    }
    openSectionEditor(sectionId) {
        var _a, _b;
        this.editStatus = null;
        if (this.bugswitchState !== "OFF") {
            this.editStatus = { type: 'error', msg: 'Edit denied: BUGSWITCH must be OFF (Gate 1)' };
            this.update();
            return;
        }
        if (!this.ataValidated) {
            this.editStatus = { type: 'error', msg: 'Edit denied: ATA validation required (Gate 2)' };
            this.update();
            return;
        }
        this.selectedSectionId = sectionId;
        this.sectionEditorContent = ((_b = (_a = this.bbcBookData) === null || _a === void 0 ? void 0 : _a['bbc-structure']) === null || _b === void 0 ? void 0 : _b[sectionId]) || "";
        this.update();
    }
    closeSectionEditor() {
        this.selectedSectionId = null;
        this.sectionEditorContent = "";
        this.editStatus = null;
        this.update();
    }
    async submitSectionEdit() {
        if (!this.selectedSectionId)
            return;
        try {
            const res = await this.fetchWithTimeout(`/second-foundation/bbc-book/section/${this.selectedSectionId}/edit`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ataValidated: true,
                    content: this.sectionEditorContent,
                    identity: this.triadIdentity
                })
            });
            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                this.editStatus = { type: 'error', msg: `Edit failed [${res.status}]: ${err.error || res.statusText}` };
                this.update();
                return;
            }
            const data = await res.json();
            this.bbcBookData = data.data;
            this.editStatus = { type: 'success', msg: `Section ${this.selectedSectionId} updated and versioned` };
            this.selectedSectionId = null;
            this.sectionEditorContent = "";
            this.update();
        }
        catch (e) {
            this.editStatus = { type: 'error', msg: `Request error: ${e.message || e}` };
            this.update();
        }
    }
    async toggleVersionHistory() {
        this.showVersionHistory = !this.showVersionHistory;
        if (this.showVersionHistory) {
            try {
                const res = await this.fetchWithTimeout('/second-foundation/bbc-book/versions');
                if (res.ok) {
                    const data = await res.json();
                    this.versions = data.versions || [];
                }
                else {
                    console.error(`[dbug-q] Versions fetch failed [${res.status}]:`, await res.text());
                }
            }
            catch (e) {
                console.error('[dbug-q] Failed to fetch versions', e);
            }
        }
        this.update();
    }
    async restoreVersion(versionName) {
        if (!confirm(`Restore BBC BOOK to ${versionName}? This will overwrite current state.`))
            return;
        try {
            const res = await this.fetchWithTimeout(`/second-foundation/bbc-book/restore/${versionName}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ataValidated: true,
                    identity: this.triadIdentity
                })
            });
            if (res.ok) {
                const data = await res.json();
                this.bbcBookData = data.data;
                this.editStatus = { type: 'success', msg: `Restored ${versionName}` };
                this.showVersionHistory = false;
                this.update();
            }
            else {
                const err = await res.json().catch(() => ({}));
                this.editStatus = { type: 'error', msg: `Restore failed [${res.status}]: ${err.error || res.statusText}` };
                this.update();
            }
        }
        catch (e) {
            this.editStatus = { type: 'error', msg: `Request error: ${e.message || e}` };
            this.update();
        }
    }
    async dispatchCommand() {
        this.isDispatching = true;
        this.update();
        const correlationId = `cmd-${Date.now()}`;
        const timestamp = new Date().toISOString();
        try {
            const res = await this.fetchWithTimeout(`/services/health-orchestrator/agents/${this.commandAgent}/command`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: this.commandAction, correlationId, timestamp })
            });
            let responseData = {};
            try {
                responseData = await res.json();
            }
            catch (e) {
                responseData = { raw: await res.text() };
            }
            this.commandHistory.unshift({
                timestamp, correlationId, agent: this.commandAgent,
                action: this.commandAction, status: res.status, response: responseData
            });
        }
        catch (e) {
            this.commandHistory.unshift({
                timestamp, correlationId, agent: this.commandAgent,
                action: this.commandAction, status: 500, response: { error: e.message }
            });
        }
        this.isDispatching = false;
        this.update();
    }
    render() {
        var _a;
        const h = React.createElement;
        const canEdit = this.bugswitchState === "OFF" && this.ataValidated;
        const sections = ((_a = this.bbcBookData) === null || _a === void 0 ? void 0 : _a['bbc-structure']) || {};
        const sectionList = Object.keys(sections).map(sectionId => h('div', { key: sectionId, style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', background: '#1e1e1e', marginBottom: '4px', borderRadius: '4px' } }, h('span', { style: { color: '#00aaff', fontFamily: 'monospace', fontSize: '0.9em' } }, sectionId), h('button', {
            onClick: () => this.openSectionEditor(sectionId), disabled: !canEdit,
            style: { padding: '4px 8px', fontSize: '0.8em', background: canEdit ? '#007acc' : '#555', color: 'white', border: 'none', borderRadius: '4px', cursor: canEdit ? 'pointer' : 'not-allowed' }
        }, 'Edit')));
        const sectionModal = this.selectedSectionId ? h('div', { style: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 9999 } }, h('div', { style: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)' } }), h('div', { style: { position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)', width: '500px', background: '#252526', padding: '20px', borderRadius: '6px', border: '1px solid #444' } }, h('h3', { style: { color: '#00ffcc', marginTop: 0 } }, `Edit Section: ${this.selectedSectionId}`), this.editStatus ? h('div', { style: { padding: '10px', marginBottom: '10px', borderRadius: '4px', background: this.editStatus.type === 'success' ? '#1e3a1e' : '#3a1e1e', color: this.editStatus.type === 'success' ? '#00ff00' : '#ff5555' } }, this.editStatus.msg) : null, h('textarea', { value: this.sectionEditorContent, onChange: (e) => { this.sectionEditorContent = e.target.value; }, style: { width: '100%', height: '150px', background: '#1e1e1e', color: '#d4d4d4', fontFamily: 'monospace', padding: '10px', border: '1px solid #444', borderRadius: '4px', boxSizing: 'border-box' } }), h('div', { style: { marginTop: '15px', display: 'flex', gap: '10px', justifyContent: 'flex-end' } }, h('button', { onClick: () => this.closeSectionEditor(), style: { padding: '8px 16px', background: '#555', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' } }, 'Cancel'), h('button', { onClick: () => this.submitSectionEdit(), style: { padding: '8px 16px', background: '#007acc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' } }, 'Save Section')))) : null;
        const versionModal = this.showVersionHistory ? h('div', { style: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 9999 } }, h('div', { style: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)' } }), h('div', { style: { position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)', width: '400px', background: '#252526', padding: '20px', borderRadius: '6px', border: '1px solid #444', maxHeight: '60vh', overflowY: 'auto' } }, h('h3', { style: { color: '#00ffcc', marginTop: 0 } }, 'BBC BOOK Version History'), this.versions.length === 0 ? h('p', { style: { color: '#888' } }, 'No versions found.') : null, ...this.versions.map(v => h('div', { key: v, style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', background: '#1e1e1e', marginBottom: '4px', borderRadius: '4px' } }, h('span', { style: { color: '#ccc', fontFamily: 'monospace', fontSize: '0.85em' } }, v), h('button', { onClick: () => this.restoreVersion(v), disabled: !canEdit, style: { padding: '4px 8px', fontSize: '0.8em', background: canEdit ? '#aa5500' : '#555', color: 'white', border: 'none', borderRadius: '4px', cursor: canEdit ? 'pointer' : 'not-allowed' } }, 'Restore'))))) : null;
        const commandLog = this.commandHistory.map((log, idx) => h('div', { key: idx, style: { padding: '10px', background: '#111', marginBottom: '8px', borderRadius: '4px', borderLeft: `3px solid ${log.status === 200 ? '#00ff00' : '#ff5555'}` } }, h('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: '0.8em', color: '#888', marginBottom: '5px' } }, h('span', null, `[${log.timestamp.split('T')[1].split('.')[0]}]`), h('span', { style: { color: '#00aaff' } }, `ID: ${log.correlationId}`)), h('div', { style: { fontSize: '0.9em', color: '#ccc' } }, `Agent: `, h('strong', { style: { color: '#fff' } }, log.agent), ` | Action: `, h('strong', { style: { color: '#fff' } }, log.action), ` | Status: `, h('strong', { style: { color: log.status === 200 ? '#00ff00' : '#ff5555' } }, log.status)), h('pre', { style: { margin: '5px 0 0 0', fontSize: '0.8em', color: '#aaa', maxHeight: '100px', overflowY: 'auto' } }, JSON.stringify(log.response, null, 2))));
        return h('div', { style: { padding: '20px', color: '#cccccc', fontFamily: 'monospace', height: '100%', overflowY: 'auto' } }, h('h2', { style: { color: '#00ffcc', borderBottom: '1px solid #444', paddingBottom: '10px' } }, 'TIANGAN CONTROL CENTER ', h('span', { style: { fontSize: '0.8em', color: '#888' } }, `(Score: ${this.ecosystemScore}%)`)), h('div', { style: { marginTop: '20px', padding: '20px', border: '1px solid #444', borderRadius: '8px', backgroundColor: '#1e1e1e' } }, h('h3', { style: { color: '#00ffcc', marginTop: 0 } }, 'SECOND FOUNDATION'), h('div', { style: { marginBottom: '20px', padding: '15px', background: '#252526', borderRadius: '4px' } }, h('div', { style: { marginBottom: '10px' } }, h('strong', null, 'BUGSWITCH State: '), h('span', { style: { fontWeight: 'bold', marginLeft: '10px', color: this.bugswitchState === 'ON' ? '#00ff00' : (this.bugswitchState === 'OFF' ? '#ff0000' : '#ffaa00') } }, this.bugswitchState)), h('div', { style: { marginBottom: '15px', display: 'flex', alignItems: 'center' } }, h('input', { type: 'checkbox', id: 'ata-checkbox', checked: this.ataValidated, onChange: (e) => { this.ataValidated = e.target.checked; this.update(); }, style: { marginRight: '8px', cursor: 'pointer' } }), h('label', { htmlFor: 'ata-checkbox', style: { color: '#ccc', cursor: 'pointer' } }, 'ATA Validated')), h('button', { onClick: () => this.toggleBugswitch(), disabled: !this.ataValidated, style: { padding: '8px 16px', background: this.ataValidated ? '#007acc' : '#555', color: 'white', border: 'none', borderRadius: '4px', cursor: this.ataValidated ? 'pointer' : 'not-allowed', fontWeight: 'bold' } }, 'Toggle BUGSWITCH')), h('div', { style: { padding: '15px', background: '#252526', borderRadius: '4px' } }, h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' } }, h('h4', { style: { color: '#00ffcc', margin: 0 } }, 'BBC BOOK (Schema v1.1)'), h('button', { onClick: () => this.toggleVersionHistory(), style: { padding: '6px 12px', background: '#aa5500', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9em' } }, 'View Versions')), h('pre', { style: { color: '#d4d4d4', fontSize: '12px', maxHeight: '200px', overflowY: 'auto', background: '#111', padding: '10px', borderRadius: '4px', border: '1px solid #333' } }, this.bbcBookData ? JSON.stringify(this.bbcBookData, null, 2) : 'Loading...'), h('h5', { style: { color: '#00aaff', marginTop: '15px', marginBottom: '10px' } }, 'Sections'), h('div', { style: { maxHeight: '150px', overflowY: 'auto' } }, sectionList.length > 0 ? sectionList : h('span', { style: { color: '#888', fontSize: '0.9em' } }, 'No sections defined.')))), h('div', { style: { marginTop: '20px', padding: '20px', border: '1px solid #444', borderRadius: '8px', backgroundColor: '#1e1e1e' } }, h('h3', { style: { color: '#ffaa00', marginTop: 0 } }, 'COMMAND DISPATCH (TASK-026)'), h('div', { style: { display: 'flex', gap: '10px', marginBottom: '15px' } }, h('select', {
            value: this.commandAgent,
            onChange: (e) => { this.commandAgent = e.target.value; this.update(); },
            style: { padding: '8px', background: '#252526', color: '#fff', border: '1px solid #444', borderRadius: '4px', flex: 1 }
        }, ...this.agents.map((agent) => {
            const agentName = typeof agent === 'string' ? agent : (agent.name || agent.id || 'unknown');
            return h('option', { key: agentName, value: agentName }, agentName);
        })), h('select', {
            value: this.commandAction,
            onChange: (e) => { this.commandAction = e.target.value; this.update(); },
            style: { padding: '8px', background: '#252526', color: '#fff', border: '1px solid #444', borderRadius: '4px', flex: 1 }
        }, h('option', { value: 'reportHealth' }, 'reportHealth'), h('option', { value: 'restart' }, 'restart'), h('option', { value: 'flushCache' }, 'flushCache'), h('option', { value: 'runScenario' }, 'runScenario')), h('button', {
            onClick: () => this.dispatchCommand(),
            disabled: this.isDispatching,
            style: { padding: '8px 16px', background: this.isDispatching ? '#555' : '#ffaa00', color: '#000', border: 'none', borderRadius: '4px', cursor: this.isDispatching ? 'not-allowed' : 'pointer', fontWeight: 'bold' }
        }, this.isDispatching ? 'Dispatching...' : 'DISPATCH')), h('div', { style: { maxHeight: '300px', overflowY: 'auto' } }, this.commandHistory.length > 0 ? commandLog : h('div', { style: { color: '#888', textAlign: 'center', padding: '20px' } }, 'No commands dispatched yet.'))), sectionModal, versionModal);
    }
};
exports.TianganWidget = TianganWidget;
TianganWidget.ID = exports.TIANGAN_WIDGET_ID;
TianganWidget.LABEL = 'Tiangan Control Center';
__decorate([
    (0, inversify_1.postConstruct)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TianganWidget.prototype, "init", null);
exports.TianganWidget = TianganWidget = TianganWidget_1 = __decorate([
    (0, inversify_1.injectable)()
], TianganWidget);
//# sourceMappingURL=tiangan-widget.js.map