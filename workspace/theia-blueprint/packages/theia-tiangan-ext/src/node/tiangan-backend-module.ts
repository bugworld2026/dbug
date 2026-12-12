import { injectable } from '@theia/core/shared/inversify';
import { BackendApplicationContribution } from '@theia/core/lib/node/backend-application';
import * as express from 'express';
import * as axios from 'axios';

@injectable()
export class TianganProxyContribution implements BackendApplicationContribution {
    configure(app: express.Application): void {
        // ==========================================
        // EXISTING TIANGAN PROXY ROUTES (tiangan-core: 2001)
        // ==========================================
        app.get('/services/tiangan-proxy/agents', async (req: express.Request, res: express.Response) => {
            try {
                const result = await axios.default.get('http://localhost:2001/agents');
                res.json(result.data);
            } catch (err: any) {
                res.status(500).json({ error: 'Agent fetch failed', details: err.message });
            }
        });

        app.post('/services/tiangan-proxy/agents/:id/restart', async (req: express.Request, res: express.Response) => {
            try {
                const result = await axios.default.post(`http://localhost:2001/agents/${req.params.id}/restart`, req.body);
                res.json(result.data);
            } catch (err: any) {
                res.status(500).json({ error: 'Agent restart failed', details: err.message });
            }
        });

        app.get('/services/tiangan-proxy/health', async (req: express.Request, res: express.Response) => {
            try {
                const result = await axios.default.get('http://localhost:2001/health');
                res.json(result.data);
            } catch (err: any) {
                res.status(500).json({ error: 'Health check failed', details: err.message });
            }
        });

        app.get('/health', (req: express.Request, res: express.Response) => {
            res.json({ status: 'healthy', service: 'theia-blueprint', port: 2010 });
        });

        // ==========================================
        // SECOND FOUNDATION PROXY ROUTES (TASK-033)
        // bugswitch-control: 2005, bbc-book-editor: 2006
        // ==========================================
        app.get('/second-foundation/bugswitch/state', async (req: express.Request, res: express.Response) => {
            try {
                const result = await axios.default.get('http://localhost:2005/bugswitch/state');
                res.json(result.data);
            } catch (err: any) {
                res.status(500).json({ error: 'BUGSWITCH state fetch failed', details: err.message });
            }
        });

        app.post('/second-foundation/bugswitch/toggle', async (req: express.Request, res: express.Response) => {
            try {
                const result = await axios.default.post('http://localhost:2005/bugswitch/toggle', req.body);
                res.json(result.data);
            } catch (err: any) {
                res.status(500).json({ error: 'BUGSWITCH toggle failed', details: err.message });
            }
        });

        app.get('/second-foundation/bbc-book/view', async (req: express.Request, res: express.Response) => {
            try {
                const result = await axios.default.get('http://localhost:2006/bbc-book/view');
                res.json(result.data);
            } catch (err: any) {
                res.status(500).json({ error: 'BBC BOOK view failed', details: err.message });
            }
        });

        app.get('/second-foundation/bbc-book/section/:id', async (req: express.Request, res: express.Response) => {
            try {
                const result = await axios.default.get(`http://localhost:2006/bbc-book/section/${req.params.id}`);
                res.json(result.data);
            } catch (err: any) {
                res.status(500).json({ error: 'BBC BOOK section fetch failed', details: err.message });
            }
        });

        // ==========================================
        // BUTTON-EXPRESS PROXY ROUTES (TASK-056)
        // button-express: 2009
        // ==========================================
        app.get('/api/button-express/buttons', async (req: express.Request, res: express.Response) => {
            try {
                const result = await axios.default.get('http://localhost:2009/api/buttons');
                res.json(result.data);
            } catch (err: any) {
                res.status(500).json({ error: 'Button manifest fetch failed', details: err.message });
            }
        });

        app.post('/api/button-express/execute', async (req: express.Request, res: express.Response) => {
            try {
                const result = await axios.default.post('http://localhost:2009/api/execute', req.body);
                res.json(result.data);
            } catch (err: any) {
                res.status(500).json({ error: 'Script execution failed', details: err.message });
            }
        });
    }
}