const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const reportController = require('../controllers/reportController');
const authMiddleware = require('../middleware/authMiddleware');

// Authentication routes
router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);

// Report routes
router.post('/reports', reportController.createReport);
router.get('/reports', authMiddleware, reportController.getAllReports);
router.put('/reports/:id', authMiddleware, reportController.updateReportStatus);

module.exports = router;