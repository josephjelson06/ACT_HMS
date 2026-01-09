const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

router.post('/webhook', aiController.handleWebhook);
router.post('/parse-intent', aiController.parseIntent);
router.get('/context/:guest_id', aiController.getContext);

module.exports = router;
