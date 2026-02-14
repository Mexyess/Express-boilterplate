const formatStack = (stack) => {
    if (!stack) return undefined;
    return stack.split("\n").map(line => line.trim()).filter(line => !line.includes("node_modules")).slice(0, 10);
};

export const errorHandler = (err, req, res, next) => {
    
    const statusCode = err.statusCode || 500;

    let message = err.message || 'Internal Server Error';
    if (err.name === 'SyntaxError') {
        message = 'Invalid JSON payload';
    }

    const errors = {
        details: err.details || undefined,
        name: err.name || undefined,
        stack: formatStack(err.stack)
    }

    const response = {
        status: statusCode, 
        message, 
        ...(process.env.NODE_ENV === "DEV" && { errors } ) 
    };
    return res.status(statusCode).json(response);
}