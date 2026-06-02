const jwt = require('jsonwebtoken');


// Authentication Middleware
const verifyToken = (req, res, next) => {

    // Header se token lena
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.startsWith('Bearer ')
        ? authHeader.split(' ')[1]
        : authHeader;

    // Token check
    if (!token) {

        return res.status(401).json({
            message: 'Access Denied. No Token Provided'
        });
    }

    try {

        // Token verify
        const verified = jwt.verify(
            token,
            process.env.JWT_SECRET || 'mySecretKey'
        );

        // User data request me save
        req.user = verified;

        // Next function
        next();

    } catch (error) {

        return res.status(401).json({
            message: 'Invalid Token'
        });
    }

};


module.exports = verifyToken;