const jwt = require('jsonwebtoken');
const status = require('http-status-codes');

const { errorResponse } = require('../utils/response');
const { MSG } = require('../utils/msg');

const TaskAuthService = require('../services/task/task.service');
const UserAuthService = require('../services/user/user.service');

const taskAuthService = new TaskAuthService();
const userAuthService = new UserAuthService();

module.exports.authMiddleware = async (req, res, next) => {
    try {
        let token = req.headers.authorization;

        if (!token || !token.startsWith('Bearer ')) {
            return res.status(status.UNAUTHORIZED).json(errorResponse(status.UNAUTHORIZED, true, MSG.TOKEN_MISSING));
        }

        token = token.slice(7, token.length);

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        let data;

        if (decoded.isAdmin) {
            data = await taskAuthService.fetchSingleTask({ _id: decoded.id, is_deleted: false }, true);

            if (!data) {
                return res.status(status.UNAUTHORIZED).json(errorResponse(status.UNAUTHORIZED, true, MSG.TOKEN_INVALID));
            }

            req.task = data;
            req.user = null;
        } else {
            data = await userAuthService.fetchSingleUser({ _id: decoded.id, is_deleted: false, is_active: true }, true);

            if (!data) {
                return res.status(status.UNAUTHORIZED).json(errorResponse(status.UNAUTHORIZED, true, MSG.TOKEN_INVALID));
            }

            req.user = data;
            req.task = null;
        }

        next();

    } catch (error) {
        console.log("Auth Middleware Error: ", error.message);
        if (error.name === 'TokenExpiredError') {
            return res.status(status.UNAUTHORIZED).json(errorResponse(status.UNAUTHORIZED, true, "Token has expired. Please login again."));
        }
        return res.status(status.UNAUTHORIZED).json(errorResponse(status.UNAUTHORIZED, true, MSG.TOKEN_INVALID));
    }
}