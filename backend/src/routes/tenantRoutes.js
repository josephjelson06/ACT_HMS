const express = require('express');
const router = express.Router();
const tenantController = require('../controllers/tenantController');

// TODO: Add SuperAdmin middleware check here
router.get('/tenants', tenantController.listTenants);
router.post('/tenants', tenantController.createTenant);

module.exports = router;
