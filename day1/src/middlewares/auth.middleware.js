import jwt from "../utils/jwt.js";

//! verify user logged in  state (authenticaion )

const auth = (req, res, next) => {
  const token = req.headers.cookie?.split("=")[1];
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  try {
    const data = jwt.verifyToken(token);
    req.user = data;
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }

  next();
};

export default auth;
