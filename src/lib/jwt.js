const jwt = require("jsonwebtoken");

const checkToken = (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(401).json({ message: "Token is required", status: 401 });

    jwt.verify(token.split(" ")[1], "your_jwt_secret_key", (err, decoded) => {
        if (err) return res.status(403).json({ message: "Invalid token", status: 403 });
        req.user = decoded;
        next();
    });
};

module.exports = checkToken;