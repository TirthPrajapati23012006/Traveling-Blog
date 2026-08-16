import jwt from "jsonwebtoken";

// Protects routes: user must be logged in (valid JWT cookie)
export const verifyToken = (req, res, next) => {
  const token = req.cookies?.access_token;
  if (!token) {
    return res.status(401).json({ success: false, message: "You must be logged in to do that." });
  }
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ success: false, message: "Session expired. Please login again." });
    }
    req.userId = decoded.id;
    req.userName = decoded.name;
    next();
  });
};

// Doesn't block the request, just attaches req.userId if a valid cookie exists
export const attachUserIfLoggedIn = (req, res, next) => {
  const token = req.cookies?.access_token;
  if (!token) return next();
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (!err && decoded) {
      req.userId = decoded.id;
      req.userName = decoded.name;
    }
    next();
  });
};
