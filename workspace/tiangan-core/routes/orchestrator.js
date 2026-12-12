const express = require('express');
const router = express.Router();

router.get('/state', (req, res) => {
  res.json({
    orchestrator: 'online',
    ts: Date.now()
  });
});

module.exports = router;
