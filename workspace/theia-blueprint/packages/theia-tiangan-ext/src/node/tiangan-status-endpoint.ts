import { injectable } from '@theia/core/shared/inversify';
import { BackendApplicationContribution } from '@theia/core/lib/node/backend-application';
import * as express from 'express';

@injectable()
export class TianganStatusEndpoint implements BackendApplicationContribution {
    configure(app: express.Application): void {
        app.get('/tiangan/status', (_req: express.Request, res: express.Response) => {
            res.json({
                backend: "Tiangan backend is alive and responding.",
                backendOk: true,
                widget: true,
                command: true,
                menu: true
            });
        });

        app.post('/tiangan/register', (req: express.Request, res: express.Response) => {
            const { agentId, role, endpoints } = req.body;
            console.log(`[Tiangan] Agent registered: ${agentId} (${role})`);
            res.json({ status: 'registered', agentId, timestamp: new Date().toISOString() });
        });
        
        console.log("[Tiangan] Status and Registration endpoints configured.");
    }
}