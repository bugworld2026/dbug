import { BaseWidget } from '@theia/core/lib/browser';
export declare class ButtonExpressPanel extends BaseWidget {
    static readonly ID = "button-express-panel";
    static readonly LABEL = "Button Express";
    constructor();
    protected init(): Promise<void>;
    protected onAfterAttach(msg: any): void;
    private renderUI;
    private executeScript;
}
//# sourceMappingURL=button-express-panel.d.ts.map