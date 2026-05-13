const mongoose = require('mongoose');

const SubTaskSchema = new mongoose.Schema({
    subTaskId: {
        type: mongoose.Types.ObjectId,
        ref: 'SubTask',
        required: [true, 'missing sub task']
    },
    isFinished: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

module.exports = mongoose.model('SubTask', SubTaskSchema);