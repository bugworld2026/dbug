import { Router, Request, Response } from 'express';

const router = Router();

router.get('/', (req: Request, res: Response) => {
    res.json({
        status: 'success',
        agents: globalThis.__AGENTS__ || [],
        timestamp: Date.now()
    });
});

router.post('/register', (req: Request, res: Response) => {
    const { agentId, port } = req.body;

    if (!agentId || !port) {
        return res.status(400).json({ status: 'error', message: 'Missing agentId or port' });
    }

    globalThis.__AGENTS__.push({ agentId, port, registeredAt: Date.now() });

    res.json({ status: 'success', agentId, port });
});

export default router;
