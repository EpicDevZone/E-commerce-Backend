import userService from "../services/user.service.js";
import uploadFiles from "../utils/fileUploader.js";

//!All the functions related to the user

//!Create User controller
const createUser = async (req, res) => {
  try {
    const createdUser = await userService.createUser(req.body);

    res.json(createdUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//! Get All Users Controller
const getUsers = async (req, res) => {
  try {
    const users = await userService.getUsers();

    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({
      message: "Failed to retrieve products",
      error: err.message,
    });
  }
};
//! Get Auth User Controller
const getAuthUser = async (req, res) => {
  try {
    const user = await userService.getAuthUser(req.user.id);

    res.status(200).json(user);
  } catch (err) {
    res.status(400).json({
      message: "Failed to retrieve products",
      error: err.message,
    });
  }
};

//! Get User By Id controller

const getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);

    res.status(200).json(user);
  } catch (err) {
    res.status(400).json({
      message: "Failed to retrieve products",
      error: err.message,
    });
  }
};

//!Update User Controller
const updateUser = async (req, res) => {
  const id = req.params.id;
  const input = req.body;

  try {
    const data = await userService.updateUser(id, {
      name: input.name,
      phone: input.phone,
      address: input.address,
      email: input.email,
      roles: input.roles,
      isActive: input.isActive,
    });

    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
//!Update Auth User Controller
const updateAuthUser = async (req, res) => {
  const id = req.user.id;
  const input = req.body;

  try {
    const data = await userService.updateUser(id, {
      name: input.name,
      phone: input.phone,
      address: input.address,
      email: input.email,
    });

    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
//!Update  password Controller
const UpdatePassword = async (req, res) => {
  const id = req.params.id;
 

  try {
    const data = await userService.UpdatePassword(id,req.body);

    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
//!Update Auth User password Controller
const UpdateAuthUserPassword = async (req, res) => {
  const id = req.user.id;
 

  try {
    const data = await userService.UpdateAuthUserPassword(id,req.body);

    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//! Update profile image  controller
const updateProfileImage = async (req, res) => {
  try {
    const user = await userService.updateProfileImage(req.user.id, req.file);

    res.status(200).json(user);
  } catch (err) {
    res.status(400).json({
      message: "Failed to retrieve users",
      error: err.message,
    });
  }
};

//!Delete User controller
const deleteUser = async (req, res) => {
  const id = req.params.id;

  try {
    await userService.deleteUser(id);

    res.json({
      message: `User deleted for id: ${id}`,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export default {
  createUser,
  getUsers,
  getAuthUser,
  getUserById,
  updateUser,
  updateAuthUser,
  UpdatePassword,
  UpdateAuthUserPassword,
  updateProfileImage,
  deleteUser,
};
