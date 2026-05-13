const { StatusCodes } = require('http-status-codes');
const path = require('path');

async function notFound(req, res) {
    res.status(StatusCodes.NOT_FOUND).sendFile(path.resolve(__dirname, '../public/not-found.html'));
}

module.exports = notFound;