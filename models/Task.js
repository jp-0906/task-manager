const mongoose = require('mongoose');
const SubTask = require('./SubTask.js');

const TaskSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide task name'],
        minLength: 3,
        maxLength: 50
    },
    description: {
        type: String,
        maxLength: 500
    },
    schedule: {
        type: mongoose.Types.Array
    },
    days: {
        type: mongoose.Types.Array
    },
    createdBy: {
        type: mongoose.Types.ObjectId,
        required: [true, 'No user'],
        ref: 'User'
    }
}, { timestamps: true });

TaskSchema.methods.getSubTasks = async function() {
    const { _id: mainTaskId } = this;
    const subTasks = await SubTask.find({ mainTaskId });

    return subTasks;
};

module.exports = mongoose.model('Task', TaskSchema);