import { users } from "../models/model.js";

export function currentUserMiddleware(req, res, next) {
    const userIdHeader = req.header('X-User-Id')

    if(!userIdHeader) {
        req.user = {
            role: 'Admin'
        }
        return next()
    }

    const userId = Number(userIdHeader)
    const user = users.find(user => user.id === userId)

    if(!user) {
        return res.status(404).json({
            error: 'Пользователь не найден'
        })
    }

    req.user = user
    next()
}