const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.post('/drivers/:id/approve', adminController.approveDriver);
router.post('/drivers/:id/reject', adminController.rejectDriver);
router.post('/jobs/:jobId/force-assign', adminController.forceAssignJob);

module.exports = router;
