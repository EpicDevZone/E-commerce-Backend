import express from "express";
const router = express.Router();
import userController from "../controllers/user.controller.js";
import schemas from "../libs/schema/user.schema.js";
import validate from "../middlewares/validator.middlleware.js";
import Auth from "../middlewares/auth.middleware.js";
import { ROLE_ADMIN } from "../constants/roles.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.middleware.js";

//!Create User
router.post(
  "/",
  Auth,
  roleBasedAuth(ROLE_ADMIN),
  validate(schemas.userSchema),
  userController.createUser,
);
//! Get All Users route
router.get("/", Auth, roleBasedAuth(ROLE_ADMIN), userController.getUsers);
//! Get Auth User route
router.get("/me", Auth, userController.getAuthUser);

//! Get User By Id route
router.get("/:id", Auth, roleBasedAuth(ROLE_ADMIN), userController.getUserById);

//! Get User By Id route
router.patch("/profile-image", Auth, userController.updateProfileImage);
//! Update Auth User route
router.put("/me", Auth, userController.updateAuthUser);

//! Update User route
router.put("/:id", Auth, roleBasedAuth(ROLE_ADMIN), userController.updateUser);
//! Update Auth  User password route
router.put(
  "/me/change-password",
  Auth,
  validate(schemas.updatePasswordSchema),
  userController.UpdateAuthUserPassword,
);
//! Update  User password route
router.put(
  "/:id/change-password",
  Auth,
  roleBasedAuth(ROLE_ADMIN),
  userController.UpdatePassword,
);

//! Delete user route
router.delete(
  "/:id",
  Auth,
  roleBasedAuth(ROLE_ADMIN),
  userController.deleteUser,
);

export default router;
