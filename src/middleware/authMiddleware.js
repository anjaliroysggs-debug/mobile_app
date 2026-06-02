const jwt = require('jsonwebtoken');

const getTokenFromRequest = (req) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || typeof authHeader !== 'string') {
        return null;
    }

    const cleanedHeader = authHeader.trim().replace(/^['"]|['"]$/g, '');

    if (!cleanedHeader || cleanedHeader === 'null' || cleanedHeader === 'undefined') {
        return null;
    }

    const bearerMatch = cleanedHeader.match(/^Bearer\s+(.+)$/i);
    const token = bearerMatch ? bearerMatch[1].trim() : cleanedHeader;
    const cleanedToken = token.replace(/^['"]|['"]$/g, '');

    if (!cleanedToken || cleanedToken === 'null' || cleanedToken === 'undefined') {
        return null;
    }

    return cleanedToken;
};


// Authentication Middleware
const verifyToken = (req, res, next) => {

    // Header se token lena
    const token = getTokenFromRequest(req);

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
