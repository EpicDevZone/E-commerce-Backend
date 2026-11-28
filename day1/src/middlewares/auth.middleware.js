import jwt from "../utils/jwt.js";

const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  let token;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  } else {
    token = req.cookies?.token;
  }

  if (!token) {
    return res.status(401).json({ message: "Unauthorized." });
  }

  try {
    req.user = jwt.verifyToken(token);
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token." });
  }
};

export default auth;