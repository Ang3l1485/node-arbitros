// src/routes/index.js
const { Router } = require('express');

const arbitrosRouter = require('./arbitros');
const authRouter = require('./auth');

const router = Router();

// Healthcheck
router.get('/health', (req, res) => {
    res.json({ ok: true });
});

// Montaje de subrutas
router.use('/arbitros', arbitrosRouter);
router.use('/auth', authRouter);

module.exports = router;
