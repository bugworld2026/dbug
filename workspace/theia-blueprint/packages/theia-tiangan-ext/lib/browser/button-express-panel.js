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
var ButtonExpressPanel_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ButtonExpressPanel = void 0;
const inversify_1 = require("@theia/core/shared/inversify");
const browser_1 = require("@theia/core/lib/browser");
let ButtonExpressPanel = ButtonExpressPanel_1 = class ButtonExpressPanel extends browser_1.BaseWidget {
    constructor() {
        super();
        this.id = ButtonExpressPanel_1.ID;
        this.title.label = ButtonExpressPanel_1.LABEL;
        this.title.caption = ButtonExpressPanel_1.LABEL;
        this.title.closable = true;
        this.addClass('button-express-panel');
    }
    async init() {
        this.update();
    }
    onAfterAttach(msg) {
        super.onAfterAttach(msg);
        this.renderUI();
    }
    async renderUI() {
        // Clear existing content
        this.node.innerHTML = '';
        // Create Header
        const header = document.createElement('div');
        header.className = 'panel-header';
        header.innerHTML = '<h2 style="margin: 0 0 10px 0; font-size: 1.2rem;">BUTTON EXPRESS</h2>';
        this.node.appendChild(header);
        // Create Layout
        const layout = document.createElement('div');
        layout.className = 'panel-layout';
        layout.style.display = 'flex';
        layout.style.height = '100%';
        layout.style.gap = '10px';
        // Button Grid Container
        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'button-grid';
        buttonContainer.style.flex = '1';
        buttonContainer.style.display = 'grid';
        buttonContainer.style.gridTemplateColumns = 'repeat(auto-fill, minmax(150px, 1fr))';
        buttonContainer.style.gap = '10px';
        buttonContainer.style.alignContent = 'start';
        // Console Container
        const consoleContainer = document.createElement('div');
        consoleContainer.className = 'console-output';
        consoleContainer.style.flex = '1';
        consoleContainer.style.backgroundColor = '#1e1e1e';
        consoleContainer.style.color = '#d4d4d4';
        consoleContainer.style.padding = '10px';
        consoleContainer.style.borderRadius = '4px';
        consoleContainer.style.overflowY = 'auto';
        consoleContainer.style.fontFamily = 'monospace';
        consoleContainer.style.whiteSpace = 'pre-wrap';
        consoleContainer.innerText = 'Awaiting execution...';
        layout.appendChild(buttonContainer);
        layout.appendChild(consoleContainer);
        this.node.appendChild(layout);
        // Fetch buttons from backend (proxied via Theia)
        try {
            const response = await fetch('/api/button-express/buttons');
            const data = await response.json();
            data.buttons.forEach((btn) => {
                const button = document.createElement('button');
                button.className = 'express-btn';
                button.innerText = `${btn.name} [${btn.type.toUpperCase()}]`;
                button.title = btn.description;
                button.style.padding = '15px 10px';
                button.style.backgroundColor = '#0275d8';
                button.style.color = 'white';
                button.style.border = 'none';
                button.style.borderRadius = '4px';
                button.style.cursor = 'pointer';
                button.onclick = () => this.executeScript(btn, consoleContainer);
                buttonContainer.appendChild(button);
            });
        }
        catch (e) {
            consoleContainer.innerText = `Error loading manifest: ${e.message}`;
        }
    }
    async executeScript(btn, consoleDiv) {
        consoleDiv.innerText = `Executing ${btn.name}...\n`;
        try {
            const response = await fetch('/api/button-express/execute', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    button_id: btn.id,
                    script_path: btn.path,
                    script_type: btn.type
                })
            });
            const result = await response.json();
            if (result.status === 'success') {
                consoleDiv.innerText += result.output || '(No output returned)';
            }
            else {
                consoleDiv.innerText += `ERROR: ${result.message}`;
            }
        }
        catch (e) {
            consoleDiv.innerText += `NETWORK ERROR: ${e.message}`;
        }
    }
};
exports.ButtonExpressPanel = ButtonExpressPanel;
ButtonExpressPanel.ID = 'button-express-panel';
ButtonExpressPanel.LABEL = 'Button Express';
__decorate([
    (0, inversify_1.postConstruct)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ButtonExpressPanel.prototype, "init", null);
exports.ButtonExpressPanel = ButtonExpressPanel = ButtonExpressPanel_1 = __decorate([
    (0, inversify_1.injectable)(),
    __metadata("design:paramtypes", [])
], ButtonExpressPanel);
//# sourceMappingURL=button-express-panel.js.map