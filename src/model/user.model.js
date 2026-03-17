const mongoose = require('mongoose');

const UserSchema = mongoose.Schema({
    user_fname: {
        type: String,
        required: true
    },
    user_lname: {
        type: String,
        required: true
    },

    user_email: {
        type: String,
        required: true
    },
    user_password: {
        type: String,
        required: true
    },
    is_active:{
        type: Boolean,
        default: true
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

module.exports = mongoose.model('User', UserSchema, 'User');