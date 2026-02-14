import ApiError from "#utils/apiError.js";

export const validate = (schema, property = 'body') => (req, res, next) => {
    const { error, value } = schema[property].validate(req[property], {
        abortEarly: false,
        stripUnknown: true
    });

    if (error) {
        const details = error.details.map(detail => detail.message);
        return next(new ApiError(422, 'Data validation failed', details));
    }

    req[property] = value;
    next();
}