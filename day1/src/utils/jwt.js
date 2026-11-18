import jwt from "jsonwebtoken";
import config from "../config/config.js";

//! generate a JWT token for the user
const generateToken = (user) => {
  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      roles: user.roles,
    },
    config.jwtSecret,
  );
  return token;
};


//! verify the token and return the decoded data
const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    return decoded;
  } catch (error) {
    throw new Error("Invalid token");
  }
};

export default { generateToken, verifyToken };
