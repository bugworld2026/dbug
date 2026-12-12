import { Router, Request, Response } from 'express';

const router = Router();

router.get('/', (req: Request, res: Response) => {
    res.json({
        status: 'success',
        events: globalThis.__EVENTS__ || [],
        count: (globalThis.__EVENTS__ || []).length,
        timestamp: Date.now()
    });
});

export default router;
