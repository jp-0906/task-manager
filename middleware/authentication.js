const jwt = require('jsonwebtoken');
const { AuthenticationError } = require('../utils/errors');

function authentication(req, res, next) {
    const authHeader = req.authorization.headers;

    if (!authHeader && !authHeader.startsWith('Bearer ')) {
        throw new AuthenticationError('Unauthorized access');
    }

    const token = authHeader.split(' ');

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = payload;
        next();
    } catch (error) {
        throw new AuthenticationError('Unauthorized access');
    }
}

module.exports = authentication;