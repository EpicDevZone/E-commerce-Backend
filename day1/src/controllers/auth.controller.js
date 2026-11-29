import authService from "../services/auth.service.js";
import jwt from "../utils/jwt.js";
const isProd = !!process.env.VERCEL;

//!login controller
const login = async (req, res) => {
  try {
    const user = await authService.login(req.body);
    const token = jwt.generateToken(user);

    res.cookie("token", token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      maxAge: 1000 * 60 * 60 * 24,
    });

    res.status(200).json({
      message: "The user logged In successfully",
      user,
      token,
    });
  } catch (error) {
    res.status(error.statusCode || 401).json({
      message: "something went wrong",
      error: error.message,
    });
  }
};

//!register controller
const register = async (req, res) => {
  const userData = req.body || {};
  try {
    await authService.register(userData);
    res.status(200).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//!Forgor password controller
const forgotPassword = async (req, res) => {
  try {
    const user = await authService.forgotPassword(req.body);

    res.status(200).json({
      message: "Password Forgot Successfully",
      user,
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({ error: error.message });
  }
};
//!Reset password controller
const resetPassword = async (req, res) => {
  try {
    const user = await authService.resetPassword(req.body);
    res.status(200).json({ message: "Password Reset successfully", user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//!logout controller
const logout = (req, res) => {
  res.clearCookie("token");
  res.status(200).json({ message: "User logged out successfully" });
};

export default {
  login,
  register,
  forgotPassword,
  resetPassword,
  logout,
};
