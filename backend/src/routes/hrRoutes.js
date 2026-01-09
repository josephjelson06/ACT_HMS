const express = require('express');
const router = express.Router();
const hrController = require('../controllers/hrController');

router.get('/employees', hrController.getEmployees);
router.post('/employees', hrController.createEmployee);
router.post('/attendance/clock-in', hrController.clockIn);

module.exports = router;
