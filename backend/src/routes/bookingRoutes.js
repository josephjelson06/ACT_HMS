const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

/**
 * @swagger
 * tags:
 *   name: Bookings
 *   description: Guest Booking & Management
 */

/**
 * @swagger
 * /guests/search:
 *   get:
 *     summary: Search for guests
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         description: Name, email, or phone
 *     responses:
 *       200:
 *         description: List of matching guests
 */
router.get('/guests/search', bookingController.searchGuests);

/**
 * @swagger
 * /bookings:
 *   get:
 *     summary: Get all bookings
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of bookings
 *   post:
 *     summary: Create a new booking
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tenant_id
 *               - guest_id
 *               - room_id
 *             properties:
 *               tenant_id:
 *                 type: string
 *               guest_id:
 *                 type: string
 *               room_id:
 *                 type: integer
 *               check_in_date:
 *                 type: string
 *                 format: date
 *               check_out_date:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Booking created
 */
router.get('/bookings', bookingController.getBookings);
router.post('/bookings', bookingController.createBooking);

/**
 * @swagger
 * /bookings/{id}/check-in:
 *   post:
 *     summary: Check-in a guest
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Guest checked in successfully
 */
router.post('/bookings/:id/check-in', bookingController.checkIn);

module.exports = router;
