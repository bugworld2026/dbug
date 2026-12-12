import { injectable } from '@theia/core/shared/inversify';
import { MenuContribution, MenuModelRegistry } from '@theia/core/lib/common';
import { CommonMenus } from '@theia/core/lib/browser';
import { TianganCommands } from './tiangan-frontend-commands';

@injectable()
export class TianganMenuContribution implements MenuContribution {
    registerMenus(menus: MenuModelRegistry): void {
        menus.registerMenuAction(CommonMenus.VIEW, {
            commandId: TianganCommands.OPEN_ORCHESTRATION_PANEL.id,
            label: TianganCommands.OPEN_ORCHESTRATION_PANEL.label
        });
    }
}