const User = require('../../model/user.model');

module.exports = class UserAuthService {

    async registerUser(body) {
        try {
            return await User.create(body);
        } catch (error) {
            console.log("User Register Error : ", error);
        }
    }

    async fetchSingleUser(body, isSelect) {
        try {
            if (isSelect) {
                return await User.findOne(body).select('_id user_fname user_lname user_email created_at updated_at');
            } else {
                return await User.findOne(body);
            }
        } catch (error) {
            console.log("Fetch Single User Error: ", error);
        }
    }

    async fetchAllUser() {
        try {
            return await User.find({ is_deleted: false }).select('_id user_fname user_lname user_email created_at updated_at');
        } catch (error) {
            console.log("Fetch All User Error: ", error);
        }
    }

    async updateUser(id, body) {
        try {
            return await User.findByIdAndUpdate(id, body, { new: true }).select('_id user_fname user_lname user_email created_at updated_at');
        } catch (error) {
            console.log("Update User Error: ", error);
        }
    }
}