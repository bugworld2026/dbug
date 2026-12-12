import { ContainerModule } from '@theia/core/shared/inversify';
import { 
    FrontendApplicationContribution, 
    FrontendApplication, 
    WidgetFactory 
} from '@theia/core/lib/browser';
import { CommandContribution, MenuContribution } from '@theia/core/lib/common';
import { TianganWidget } from './tiangan-widget';
import { AuditDashboardWidget } from './audit-dashboard-widget'; // PHASE 6.7: Added
import { TianganCommandContribution } from './tiangan-frontend-commands';
import { TianganMenuContribution } from './tiangan-frontend-menu';
import { TianganBackendProxy } from './tiangan-backend-proxy';

export default new ContainerModule(bind => {
    // 1. Bind the Backend Proxy (Singleton for shared state/connections)
    bind(TianganBackendProxy).toSelf().inSingletonScope();

    // 2. Bind the Widgets
    bind(TianganWidget).toSelf();
    bind(AuditDashboardWidget).toSelf(); // PHASE 6.7: Added

    // 3. Register the Widget Factories (Required for Theia to manage widget lifecycle)
    bind(WidgetFactory).toDynamicValue(ctx => ({
        id: TianganWidget.ID,
        createWidget: () => ctx.container.get(TianganWidget)
    })).inSingletonScope();

    // PHASE 6.7: Added Audit Dashboard Widget Factory
    bind(WidgetFactory).toDynamicValue(ctx => ({
        id: AuditDashboardWidget.ID,
        createWidget: () => ctx.container.get(AuditDashboardWidget)
    })).inSingletonScope();

    // 4. Bind Commands
    bind(TianganCommandContribution).toSelf().inSingletonScope();
    bind(CommandContribution).toService(TianganCommandContribution);

    // 5. Bind Menus
    bind(TianganMenuContribution).toSelf().inSingletonScope();
    bind(MenuContribution).toService(TianganMenuContribution);

    // 6. Frontend Application Contribution (Startup Logic)
    bind(FrontendApplicationContribution).toDynamicValue(ctx => ({
        onStart(app: FrontendApplication) {
            console.log('[Tiangan] Frontend module initialized and ready.');
        }
    })).inSingletonScope();
});