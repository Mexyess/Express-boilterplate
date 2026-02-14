import ApiError from "#utils/apiError.js";

export const notFound = (req, res, next) => {
    return res.status(404).json({
        message:  'Route not found'
    });
}