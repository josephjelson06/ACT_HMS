const express = require('express');
const router = express.Router();
const opsController = require('../controllers/opsController');
const authMiddleware = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Operations
 *   description: Hotel Operations (Complaints, Services)
 */

/**
 * @swagger
 * /ops/complaints:
 *   get:
 *     summary: Get all hotel complaints
 *     tags: [Operations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of complaints
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   complaint_id:
 *                     type: string
 *                   category:
 *                     type: string
 *                   description:
 *                     type: string
 *                   status:
 *                     type: string
 */
router.get('/complaints', authMiddleware, opsController.getComplaints);

/**
 * @swagger
 * /ops/services:
 *   get:
 *     summary: Get service catalog
 *     tags: [Operations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of hotel services
 */
router.get('/services', authMiddleware, opsController.getServices);
router.get('/booking-services', authMiddleware, opsController.getBookingServices);

module.exports = router;
