const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/login', authController.login);
router.post('/refresh', authController.refresh);
router.post('/agent-handshake', authController.agentHandshake);

module.exports = router;
