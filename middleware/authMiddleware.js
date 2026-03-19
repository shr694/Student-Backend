const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // 1. Check if the header exists
    if (!authHeader) {
        return res.status(401).json({ message: "No token provided" });
    }

    try {
        const token = authHeader.split(" ")[1];
        
        if (!token) {
            return res.status(401).json({ message: "Token format is invalid" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        req.admin = decoded;
        next();
    } catch (err) {
        // Use 401 for auth errors; 500 is usually for server crashes
        res.status(401).json({ message: "Invalid or expired token" });
    }
};
// module.exports=(req,res,next)=>{
// const tokenHeader = req.headers.authorization;

// if (!tokenHeader) return res.status(401).json({ message: "No token" });

// // Split "Bearer <token>" and take the second part
// const token = tokenHeader.split(" ")[1]; 

// try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.admin = decoded;
//     next();
// } catch (err) {
//     res.status(401).json({ message: "Invalid or Expired token" });
// }
// }