import { Router, Request, Response } from 'express';

const router = Router();

router.get('/', (req: Request, res: Response) => {
    res.json({
        status: 'online',
        service: 'orchestrator',
        uptime: process.uptime(),
        timestamp: Date.now(),
        agents: globalThis.__AGENTS__ || []
    });
});

export default router;
