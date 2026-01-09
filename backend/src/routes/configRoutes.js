const express = require('express');
const router = express.Router();
const configController = require('../controllers/configController');

/**
 * @swagger
 * tags:
 *   name: Config
 *   description: Hotel Configuration
 */

/**
 * @swagger
 * /config/rooms:
 *   get:
 *     summary: Get all rooms
 *     tags: [Config]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of rooms
 *   post:
 *     summary: Create a new room
 *     tags: [Config]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Room created
 */
router.get('/rooms', configController.getRooms);
router.post('/rooms', configController.createRoom);

/**
 * @swagger
 * /config/services:
 *   get:
 *     summary: Get service catalog (Admin View)
 *     tags: [Config]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Service catalog
 */
router.get('/services', configController.getServices);

module.exports = router;
