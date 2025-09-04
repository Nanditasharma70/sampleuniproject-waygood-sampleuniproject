const express = require('express');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/protected', auth, (req, res) => {
  res.json({ message: `Hello ${req.admin.name}, welcome to protected admin route.` });
});

module.exports = router;
