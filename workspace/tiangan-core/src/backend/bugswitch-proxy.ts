import { Router, Request, Response } from 'express';
import axios from 'axios';
import * as path from 'path';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const configPath = path.resolve(__dirname, '../../../shared-config/src/bugworld.config');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { urls } = require(configPath);

const router = Router();
const bugswitchBase: string = urls?.bugswitch || 'http://localhost:3003';

router.get('/state', async (req: Request, res: Response) => {
    try {
        const resp = await axios.get(`${bugswitchBase}/bugswitch/state`, {
            headers: {
                'x-correlation-id': req.headers['x-correlation-id'] || 'tiangan-core-bugswitch-state',
                'x-agent-id': 'tiangan-core'
            },
            timeout: 2000
        });

        res.json({
            status: 'success',
            source: 'bugswitch',
            data: resp.data,
            timestamp: Date.now()
        });
    } catch (err: any) {
        res.status(502).json({
            status: 'error',
            message: 'Failed to fetch BUGSWITCH state',
            error: err.message,
            timestamp: Date.now()
        });
    }
});

router.post('/toggle', async (req: Request, res: Response) => {
    try {
        const resp = await axios.post(
            `${bugswitchBase}/bugswitch/toggle`,
            {
                reason: req.body?.reason || 'tiangan-core-proxy',
                correlationId: req.body?.correlationId || req.headers['x-correlation-id']
            },
            {
                headers: {
                    'x-correlation-id': req.headers['x-correlation-id'] || 'tiangan-core-bugswitch-toggle',
                    'x-agent-id': 'tiangan-core'
                },
                timeout: 2000
            }
        );

        res.json({
            status: 'success',
            source: 'bugswitch',
            data: resp.data,
            timestamp: Date.now()
        });
    } catch (err: any) {
        res.status(502).json({
            status: 'error',
            message: 'Failed to toggle BUGSWITCH',
            error: err.message,
            timestamp: Date.now()
        });
    }
});

export default router;
