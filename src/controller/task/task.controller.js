const TaskAuthService = require('../../services/task/task.service');
const moment = require('moment');
const statusCode = require('http-status-codes');
const { successResponse, errorResponse } = require('../../utils/response');
const { MSG } = require('../../utils/msg');

const taskAuthService = new TaskAuthService();

module.exports.createTask = async (req, res) => {
    try {
        req.body.user_id = req.user._id; 
        req.body.created_at = moment().format('DD/MM/YYYY, h:mm:ss A');
        req.body.updated_at = moment().format('DD/MM/YYYY, h:mm:ss A');

        const newTask = await taskAuthService.addTask(req.body);

        if (!newTask) {
            return res.status(statusCode.BAD_REQUEST).json(errorResponse(statusCode.BAD_REQUEST, true, MSG.TASK_CREATE_FAILED));
        }

        return res.status(statusCode.CREATED).json(successResponse(statusCode.CREATED, false, MSG.TASK_CREATE_SUCCESS, newTask));
    } catch (err) {
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message));
    }
};

module.exports.getAllTasks = async (req, res) => {
    try {
        const tasks = await taskAuthService.fetchAllTask(req.user._id);
        return res.status(statusCode.OK).json(successResponse(statusCode.OK, false, MSG.TASK_FETCH_SUCCESS, tasks));
    } catch (err) {
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message));
    }
};

module.exports.fetchSingleTask = async (req, res) => {
    try {
        const task = await taskAuthService.fetchSingleTask({ _id: req.params.id, user_id: req.user._id }, true);
        
        if (!task) {
            return res.status(statusCode.NOT_FOUND).json(errorResponse(statusCode.NOT_FOUND, true, MSG.TASK_NOT_FOUND));
        }
        
        return res.status(statusCode.OK).json(successResponse(statusCode.OK, false, MSG.TASK_FETCH_SUCCESS, task));
    } catch (err) {
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message));
    }
};

module.exports.updateTask = async (req, res) => {
    try {
        req.body.updated_at = moment().format('DD/MM/YYYY, h:mm:ss A');
        const updatedTask = await taskAuthService.updateTask(req.params.id, req.user._id, req.body);

        if (!updatedTask) {
            return res.status(statusCode.NOT_FOUND).json(errorResponse(statusCode.NOT_FOUND, true, MSG.TASK_NOT_FOUND));
        }

        return res.status(statusCode.OK).json(successResponse(statusCode.OK, false, MSG.TASK_UPDATE_SUCCESS, updatedTask));
    } catch (err) {
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message));
    }
};

module.exports.deleteCurrentTask = async (req, res) => {
    try {
        const deletedTask = await taskAuthService.deleteTask(req.params.id, req.user._id);

        if (!deletedTask) {
            return res.status(statusCode.NOT_FOUND).json(errorResponse(statusCode.NOT_FOUND, true, MSG.TASK_NOT_FOUND));
        }

        return res.status(statusCode.OK).json(successResponse(statusCode.OK, false, MSG.TASK_DELETE_SUCCESS, null));
    } catch (err) {
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message));
    }
}