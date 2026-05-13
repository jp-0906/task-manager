const CustomError = require('./custom-error.js');
const { StatusCodes } = require('http-status-codes');

class AuthenticationError extends CustomError {
    constructor(message = 'Authentication error') {
        super(message);
        this.statusCode = StatusCodes.UNAUTHORIZED;
    }
}

module.exports = AuthenticationError;