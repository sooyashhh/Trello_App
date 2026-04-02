const jwt = require("jsonwebtoken");

function authMiddleware(req,res,next) {
    const token = req.headers.token;
    
    const decoded = jwt.verify(token,"super-secret-password");
    const userId = decoded.userId;
    if (userId) {
        req.userid = userId;
        next();
    }
    else {
        res.status(412).json({
            message:"Invalid Token"
        })
    }

}

module.exports = {
    authMiddleware: authMiddleware
}