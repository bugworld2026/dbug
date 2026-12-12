import { ContainerModule } from '@theia/core/shared/inversify';
import { WidgetFactory } from '@theia/core/lib/browser';
import { CommandContribution, MenuContribution } from '@theia/core/lib/common';
import { TianganDashboardWidget } from './tiangan-dashboard-widget';
import { TianganDashboardContribution } from './tiangan-dashboard-contribution';

export const TianganDashboardFrontendModule = new ContainerModule(bind => {
    // Bind the widget
    bind(TianganDashboardWidget).toSelf();
    
    // Register as a widget factory
    bind(WidgetFactory).toDynamicValue(ctx => ({
        id: TianganDashboardWidget.ID,
        createWidget: () => ctx.container.get<TianganDashboardWidget>(TianganDashboardWidget)
    })).inSingletonScope();

    // Bind the contribution and wire it to Theia's command/menu systems
    bind(TianganDashboardContribution).toSelf().inSingletonScope();
    bind(CommandContribution).toService(TianganDashboardContribution);
    bind(MenuContribution).toService(TianganDashboardContribution);
});

export default TianganDashboardFrontendModule;