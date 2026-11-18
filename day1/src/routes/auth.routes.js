import express from "express";
const router = express.Router();
import authController from "../controllers/auth.controller.js";
import logger from "../middlewares/logger.js";
import validate from "../middlewares/validator.middlleware.js";
import {
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../libs/schema/auth.schema.js";
import userSchemas from "../libs/schema/user.schema.js";

//!login route
router.post("/login", validate(loginSchema), authController.login);
//!register Route
router.post("/register", validate(userSchemas.userSchema), authController.register);
//!forgot-password Route
router.post(
  "/forgot-password",
  validate(forgotPasswordSchema),
  authController.forgotPassword,
);

//! Reset Password route
router.post(
  "/reset-password",
  validate(resetPasswordSchema),
  authController.resetPassword,
);
//!Logout Route
router.post("/logout", authController.logout);

export default router;
