const UserAuthService = require('../../services/user/user.service');
const moment = require('moment');
const bcrypt = require('bcrypt');
const statusCode = require('http-status-codes');
const jwt = require('jsonwebtoken');
const { successResponse, errorResponse } = require('../../utils/response');
const { MSG } = require('../../utils/msg');

const userAuthService = new UserAuthService();

module.exports.registerUser = async (req, res) => {
    try {
        const user = await userAuthService.fetchSingleUser({ user_email: req.body.user_email, is_deleted: false }, true);

        if (user) {
            return res.status(statusCode.BAD_REQUEST).json(errorResponse(statusCode.BAD_REQUEST, true, MSG.USER_ALREADY_EXISTS));
        }

        req.body.user_password = await bcrypt.hash(req.body.user_password, 11);
        req.body.created_at = moment().format('DD/MM/YYYY, h:mm:ss A');
        req.body.updated_at = moment().format('DD/MM/YYYY, h:mm:ss A');

        const newUser = await userAuthService.registerUser(req.body);

        if (!newUser) {
            return res.status(statusCode.BAD_REQUEST).json(errorResponse(statusCode.BAD_REQUEST, true, MSG.USER_REGISTER_FAILED));
        }

        return res.status(statusCode.CREATED).json(successResponse(statusCode.CREATED, false, MSG.USER_REGISTER_SUCCESS, newUser));

    } catch (err) {
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message));
    }
}

module.exports.loginUser = async (req, res) => {
    try {
        const user = await userAuthService.fetchSingleUser({ user_email: req.body.user_email, is_deleted: false, is_active: true }, false);

        if (!user) {
            return res.status(statusCode.BAD_REQUEST).json(errorResponse(statusCode.BAD_REQUEST, true, MSG.USER_NOT_FOUND));
        }

        const isPassword = await bcrypt.compare(req.body.user_password, user.user_password);

        if (!isPassword) {
            return res.status(statusCode.BAD_REQUEST).json(errorResponse(statusCode.BAD_REQUEST, true, MSG.USER_LOGIN_FAILED));
        }

        const payload = { id: user._id };
        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: "1h" });

        return res.status(statusCode.OK).json(successResponse(statusCode.OK, false, MSG.USER_LOGIN_SUCCESS, { token }));

    } catch (err) {
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message));
    }
}