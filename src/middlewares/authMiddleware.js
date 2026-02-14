import jwt from "jsonwebtoken"
import models from "#bootstrap/models.js";

export const auth = async (req, res, next) => {
    const header = req.headers['authorization'];

    if (header) {

        const token = header.split(' ')[1];
        jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
            if (err) {
                return res.status(403).json({
                    message: 'Invalid JWT token'
                })
            } else {
                req.user = await models.User.findByPk(decoded.id);
                return next();
            }
        });
    }else {
        return res.status(403).json({
            message: 'Invalid JWT token'
        });
    }
}