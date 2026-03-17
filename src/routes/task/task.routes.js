const express = require('express');
const { createTask, getAllTasks, updateTask, fetchSingleTask, deleteCurrentTask } = require('../../controller/task/task.controller');
const { authMiddleware } = require('../../middleware/auth.middleware');

const taskRoute = express.Router();

taskRoute.post('/', authMiddleware, createTask);
taskRoute.get('/', authMiddleware, getAllTasks);
taskRoute.get('/:id', authMiddleware, fetchSingleTask);
taskRoute.patch('/:id', authMiddleware, updateTask);
taskRoute.delete('/:id', authMiddleware, deleteCurrentTask);

module.exports = taskRoute;