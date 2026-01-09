const express = require('express');
const router = express.Router();
const configController = require('../controllers/configController');

router.get('/rooms', configController.getRooms);
router.post('/rooms', configController.createRoom);
router.get('/services', configController.getServices);

module.exports = router;
