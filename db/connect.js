const mongoose = require('mongoose');
const dns = require('dns');

async function connectDB(uri) {
    dns.setServers(['8, 8, 8, 8']);
    dns.setDefaultResultOrder('ipv4first');

    mongoose.connect(uri);
}

module.exports = connectDB;