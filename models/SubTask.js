const mongoose = require('mongoose');

const SubTaskSchema = new mongoose.Schema({
    mainTaskId: {
        type: mongoose.Types.ObjectId,
        ref: 'Task',
        required: [true, 'missing main task']
    },
    name: {
        type: String,
        required: [true, 'Please provide sub task name'],
        minLength: 3,
        maxLength: 50
    },
    description: {
        type: String,
        maxLength: 500
    }
});

module.exports = mongoose.model('SubTask', SubTaskSchema);