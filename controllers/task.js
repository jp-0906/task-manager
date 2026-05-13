async function getAllTasks(req, res) {
    res.send('getAllTasks');
}

async function getTask(req, res) {
    res.send('getTask');
}

async function createTask(req, res) {
    res.send('createTask');
}

async function editTask(req, res) {
    res.send('editTask');
}

async function deleteTask(req, res) {
    res.send('deleteTask');
}

module.exports = {
    getAllTasks,
    getTask,
    createTask,
    editTask,
    deleteTask
};