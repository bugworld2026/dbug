import { Router, Request, Response } from 'express';

const router = Router();

router.post('/', (req: Request, res: Response) => {
    const { event, payload, source } = req.body;

    if (!event) {
        return res.status(400).json({ ok: false, error: 'Missing event' });
    }

    const entry = {
        event,
        payload,
        source: source || req.headers['x-agent-id'] || 'unknown',
        timestamp: Date.now()
    };

    globalThis.__EVENTS__.push(entry);

    res.json({ ok: true });
});

export default router;
