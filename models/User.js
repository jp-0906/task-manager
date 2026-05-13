const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide name'],
        minLength: 3,
        maxLength: 50
    },
    username: {
        type: String,
        required: [true, 'Please provide username'],
        minLength: 3,
        maxLength: 50
    },
    password: {
        type: String,
        required: [true, 'Please provide password'],
        minLength: 3,
        maxLength: 50
    }
});

UserSchema.pre('save', async function(next) {
    const salt = bcrypt.genSalt(10);
    const hashedPassword = bcrypt.hash(this.password, salt);

    this.password = hashedPassword;
    next();
});

UserSchema.methods.createJWT = function() {
    const token = jwt.sign(
        { userId: this._id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_LIFETIME }
    );

    return token;
};

UserSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);