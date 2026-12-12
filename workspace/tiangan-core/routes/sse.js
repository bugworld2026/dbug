const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  res.write(`data: ${JSON.stringify({ sse: 'connected', ts: Date.now() })}\n\n`);

  const interval = setInterval(() => {
    res.write(`data: ${JSON.stringify({ heartbeat: Date.now() })}\n\n`);
  }, 5000);

  req.on('close', () => clearInterval(interval));
});

module.exports = router;
