import { Router, Request, Response } from 'express';
import axios from 'axios';
import * as path from 'path';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const configPath = path.resolve(__dirname, '../../../shared-config/src/bugworld.config');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { urls } = require(configPath);

const router = Router();
const orchestratorBase: string = urls?.orchestrator || 'http://localhost:3001';

router.get('/state', async (req: Request, res: Response) => {
    try {
        const resp = await axios.get(`${orchestratorBase}/state`, {
            headers: {
                'x-correlation-id': req.headers['x-correlation-id'] || 'tiangan-core-orchestrator-state',
                'x-agent-id': 'tiangan-core'
            },
            timeout: 2000
        });

        res.json({
            status: 'success',
            source: 'orchestrator',
            data: resp.data,
            timestamp: Date.now()
        });
    } catch (err: any) {
        res.status(502).json({
            status: 'error',
            message: 'Failed to fetch orchestrator state',
            error: err.message,
            timestamp: Date.now()
        });
    }
});

export default router;
