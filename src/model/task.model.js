const mongoose = require('mongoose');

const TaskSchema = mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    task_title: {
        type: String,
        required: true
    },
    task_description: {
        type: String,
        required: true
    },
    task_status: {
        type: String,
        required: true
    },
    task_priority: {
        type: String,
        required: true
    },
    task_dueDate: {
        type: String,
        required: true
    },
    is_deleted: {
        type: Boolean,
        default: false
    },
    created_at: {
        type: String,
        required: true
    },
    updated_at: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Task', TaskSchema, 'Task');