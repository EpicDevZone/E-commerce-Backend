import jwt from "../utils/jwt.js";

//! Verify user authentication
const auth = (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized: Token not found",
    });
  }

  try {
    const data = jwt.verifyToken(token);
    req.user = data;

    console.log("Authenticated user:", req.user.id);

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

export default auth;