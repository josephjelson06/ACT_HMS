const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

router.get('/guests/search', bookingController.searchGuests);
router.get('/bookings', bookingController.getBookings);
router.post('/bookings', bookingController.createBooking);
router.post('/bookings/:id/check-in', bookingController.checkIn);

module.exports = router;
