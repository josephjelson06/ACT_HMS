const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

/**
 * @swagger
 * tags:
 *   name: AI
 *   description: AI Engine Integration
 */

/**
 * @swagger
 * /ai/webhook:
 *   post:
 *     summary: Handle incoming voice/text webhook
 *     tags: [AI]
 *     responses:
 *       200:
 *         description: Webhook processed
 */
router.post('/webhook', aiController.handleWebhook);

/**
 * @swagger
 * /ai/parse-intent:
 *   post:
 *     summary: Parse raw text into structured intent
 *     tags: [AI]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               text:
 *                 type: string
 *     responses:
 *       200:
 *         description: Intent parsed
 */
router.post('/parse-intent', aiController.parseIntent);

/**
 * @swagger
 * /ai/context/{guest_id}:
 *   get:
 *     summary: Retrieve guest context for AI
 *     tags: [AI]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: guest_id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Guest context
 */
router.get('/context/:guest_id', aiController.getContext);

module.exports = router;
