import { ContainerModule } from '@theia/core/shared/inversify';
import { BackendApplicationContribution } from '@theia/core/lib/node/backend-application';
import * as express from 'express';
export declare class TianganProxyContribution implements BackendApplicationContribution {
    configure(app: express.Application): void;
}
declare const _default: ContainerModule;
export default _default;
//# sourceMappingURL=tiangan-backend-main-module.d.ts.map