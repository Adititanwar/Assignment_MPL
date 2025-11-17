const express = require('express');
const router = express.Router();
const authCtrl = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');
const {request} = require('../middleware/log.middleware')

router.post('/signup', authCtrl.signup);
router.post('/login', request, authCtrl.login);
router.get('/me', protect, request, authCtrl.getMe);
router.get('/all', authCtrl.getAllUser);

module.exports = router;