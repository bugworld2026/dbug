const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    agents: [
      { id: 'adminc-', role: 'primary' },
      { id: 'admin-q', role: 'secondary' },
      { id: 'adminx-', role: 'tertiary' }
    ]
  });
});

module.exports = router;
