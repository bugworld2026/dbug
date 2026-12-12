import { Router, Request, Response } from 'express';

const router = Router();

router.get('/', (req: Request, res: Response) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    res.write(`data: ${JSON.stringify({ type: 'connected', ts: Date.now() })}\n\n`);

    const interval = setInterval(() => {
        res.write(`data: ${JSON.stringify({
            type: 'orchestrator-heartbeat',
            ts: Date.now(),
            uptime: process.uptime()
        })}\n\n`);
    }, 5000);

    req.on('close', () => clearInterval(interval));
});

export default router;
