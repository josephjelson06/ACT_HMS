const express = require('express');
const router = express.Router();
const tenantController = require('../controllers/tenantController');
const authMiddleware = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: SaaS Administration (SuperAdmin)
 */

/**
 * @swagger
 * /admin:
 *   get:
 *     summary: List all tenants (Hotels)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of tenants
 */
router.get('/', authMiddleware, tenantController.listTenants);

/**
 * @swagger
 * /admin/register:
 *   post:
 *     summary: Register a new tenant
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               hotel_name:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tenant created
 */
router.post('/register', authMiddleware, tenantController.registerTenant);

/**
 * @swagger
 * /admin/subscriptions:
 *   get:
 *     summary: Get all tenant subscriptions
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of subscriptions
 */
router.get('/subscriptions', authMiddleware, tenantController.getSubscriptions);

/**
 * @swagger
 * /admin/plans:
 *   get:
 *     summary: Get items in subscription plans
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of plans
 */
router.get('/plans', authMiddleware, tenantController.getPlans);

/**
 * @swagger
 * /admin/payments:
 *   get:
 *     summary: Get payment history
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of payments
 */
router.get('/payments', authMiddleware, tenantController.getPayments);

module.exports = router;
