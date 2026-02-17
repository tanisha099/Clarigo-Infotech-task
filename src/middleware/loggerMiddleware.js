// Simple logger middleware to see requests in console
const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
};

module.exports = { logger };
