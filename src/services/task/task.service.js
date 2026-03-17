const Task = require('../../model/task.model');

module.exports = class TaskAuthService {

    async addTask(body) {
        try {
            return await Task.create(body);
        } catch (error) {
            console.log("Task Adding Error : ", error);
            throw error;
        }
    }

    async fetchSingleTask(query, isSelect) {
        try {
            const finalQuery = { ...query, is_deleted: false };
            
            if (isSelect) {
                return await Task.findOne(finalQuery).select('_id task_title task_description task_status task_priority task_dueDate created_at updated_at user_id');
            } else {
                return await Task.findOne(finalQuery);
            }
        } catch (error) {
            console.log("Fetch Single Task Error: ", error);
            throw error;
        }
    }

    async fetchAllTask(userId) {
        try {
            return await Task.find({ user_id: userId, is_deleted: false }).select('_id task_title task_description task_status task_priority task_dueDate created_at updated_at');
        } catch (error) {
            console.log("Fetch All Task Error: ", error);
            throw error;
        }
    }

    async updateTask(id, userId, body) {
        try {
            return await Task.findOneAndUpdate({ _id: id, user_id: userId, is_deleted: false }, body, { new: true }).select('_id task_title task_description task_status task_priority task_dueDate created_at updated_at');
        } catch (error) {
            console.log("Update Task Error: ", error);
            throw error;
        }
    }

    async deleteTask(id, userId) {
        try {
            return await Task.findOneAndUpdate({ _id: id, user_id: userId, is_deleted: false },{ is_deleted: true },{ new: true });
        } catch (error) {
            console.log("Delete Task Error: ", error);
            throw error;
        }
    }
}