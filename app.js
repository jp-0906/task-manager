require('dotenv').config();
require('express-async-error');

const express = require('express');
const app = express();

const authRouter = require('./routes/auth.js');
const taskRouter = require('./routes/task.js');

const notFoundMiddleware = require('./middleware/not-found.js');
const errorHandlerMiddleware = require('./middleware/error-handler.js');

app.use(express.json());

// routes
app.use(express.static('./public'));
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/task', taskRouter);

// middlewares
app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

async function start() {
    try {
        app.listen(process.env.PORT, () => {
            console.log(`server is listening to port ${process.env.PORT}...`);
        });
    } catch (error) {
        console.log(error);
    }
}

start();