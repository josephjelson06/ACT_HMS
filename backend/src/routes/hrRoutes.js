const express = require('express');
const router = express.Router();
const hrController = require('../controllers/hrController');
const authMiddleware = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: HR
 *   description: Human Resources & Staff
 */

/**
 * @swagger
 * /hr/employees:
 *   get:
 *     summary: List all employees
 *     tags: [HR]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of employees
 *   post:
 *     summary: Register a new employee
 *     tags: [HR]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - email
 *             properties:
 *               first_name:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       201:
 *         description: Employee created
 */
router.get('/employees', hrController.getEmployees);
router.post('/employees', hrController.createEmployee);

/**
 * @swagger
 * /hr/attendance/clock-in:
 *   post:
 *     summary: Clock in an employee
 *     tags: [HR]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Clock-in successful
 */
router.post('/attendance/clock-in', hrController.clockIn);

/**
 * @swagger
 * /hr/attendance:
 *   get:
 *     summary: View attendance logs
 *     tags: [HR]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of logs
 */
router.get('/attendance', authMiddleware, hrController.getAttendance);

module.exports = router;
