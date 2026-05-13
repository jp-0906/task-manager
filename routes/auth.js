const express = require('express');
const router = express.Router();

const {
    register,
    login
} = require('../controllers/auth.js');

router.route('/register').post(register);
router.route('/login').get(login);

module.exports = router;