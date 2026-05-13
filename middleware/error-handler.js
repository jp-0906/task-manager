const { StatusCodes } = require('http-status-codes');

function errorHandler(err, req, res, next) {
    let customError = {
        message: err.message || 'Internal Server Error',
        statusCode: err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR
    }

    return res.status(customError.statusCode).json({ success: fail, msg: customError.message });
}

module.exports = errorHandler;