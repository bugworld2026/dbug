import { Router, Request, Response } from 'express';
import axios from 'axios';
import * as path from 'path';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const configPath = path.resolve(__dirname, '../../../shared-config/src/bugworld.config');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { urls } = require(configPath);

const router = Router();
const bugbaseBase: string = urls?.bugbase || 'http://localhost:3004';

router.get('/structure', async (req: Request, res: Response) => {
    try {
        const resp = await axios.get(`${bugbaseBase}/bbc/structure`, {
            headers: {
                'x-correlation-id': req.headers['x-correlation-id'] || 'tiangan-core-bbc-structure',
                'x-agent-id': 'tiangan-core'
            },
            timeout: 2000
        });

        res.json({
            status: 'success',
            source: 'bugbase',
            data: resp.data,
            timestamp: Date.now()
        });
    } catch (err: any) {
        res.status(502).json({
            status: 'error',
            message: 'Failed to fetch BBC BOOK structure',
            error: err.message,
            timestamp: Date.now()
        });
    }
});

router.get('/versions', async (req: Request, res: Response) => {
    try {
        const resp = await axios.get(`${bugbaseBase}/bbc/versions`, {
            headers: {
                'x-correlation-id': req.headers['x-correlation-id'] || 'tiangan-core-bbc-versions',
                'x-agent-id': 'tiangan-core'
            },
            timeout: 2000
        });

        res.json({
            status: 'success',
            source: 'bugbase',
            data: resp.data,
            timestamp: Date.now()
        });
    } catch (err: any) {
        res.status(502).json({
            status: 'error',
            message: 'Failed to fetch BBC BOOK versions',
            error: err.message,
            timestamp: Date.now()
        });
    }
});

export default router;
