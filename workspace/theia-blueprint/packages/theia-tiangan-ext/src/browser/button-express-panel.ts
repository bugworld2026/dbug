import { injectable, postConstruct } from '@theia/core/shared/inversify';
import { BaseWidget } from '@theia/core/lib/browser';

@injectable()
export class ButtonExpressPanel extends BaseWidget {
    static readonly ID = 'button-express-panel';
    static readonly LABEL = 'Button Express';

    constructor() {
        super();
        this.id = ButtonExpressPanel.ID;
        this.title.label = ButtonExpressPanel.LABEL;
        this.title.caption = ButtonExpressPanel.LABEL;
        this.title.closable = true;
        this.addClass('button-express-panel');
    }

    @postConstruct()
    protected async init(): Promise<void> {
        this.update();
    }

    protected onAfterAttach(msg: any): void {
        super.onAfterAttach(msg);
        this.renderUI();
    }

    private async renderUI(): Promise<void> {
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
            data.buttons.forEach((btn: any) => {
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
        } catch (e: any) {
            consoleContainer.innerText = `Error loading manifest: ${e.message}`;
        }
    }

    private async executeScript(btn: any, consoleDiv: HTMLElement): Promise<void> {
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
            } else {
                consoleDiv.innerText += `ERROR: ${result.message}`;
            }
        } catch (e: any) {
            consoleDiv.innerText += `NETWORK ERROR: ${e.message}`;
        }
    }
}