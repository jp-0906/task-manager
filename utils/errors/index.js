const CustomError = require('./custom-error.js');
const BadRequestError = require('./bad-request-error.js');
const AuthenticationError = require('./authentication-error.js');
const NotFoundError = require('./not-found-error.js');

module.exports = {
    CustomError,
    BadRequestError,
    AuthenticationError,
    NotFoundError
};