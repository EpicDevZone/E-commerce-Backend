import userModel from "../models/User.model.js";
import uploadFiles from "../utils/fileUploader.js";
import bcrypt from "bcryptjs";

//! Create User Service
const createUser = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  return await userModel.create({ ...data, password: hashedPassword });
};

//!Get All Users  service
const getUsers = async () => {
  const users = await userModel.find();

  return users;
};

//!Get Auth  User By Id  service
const getAuthUser = async (id) => {
  const user = await userModel.findById(id);

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    address: user.address,
    roles: user.roles,
    isActive: user.isActive,
    createdAt: user.createdAt,
    phone: user.phone,
  };
};
//!Get User By Id  service
const getUserById = async (id) => {
  const user = await userModel.findById(id);

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    address: user.address,
    roles: user.roles,
    isActive: user.isActive,
    createdAt: user.createdAt,
    phone: user.phone,
  };
};

//! Update User Service
const updateUser = async (id, data) => {
  return await userModel.findByIdAndUpdate(id, data, {
    returnDocument: "after",
  });
};

//! Update User password  Service
const UpdatePassword = async (id, data) => {
  if (!data && !data.password) {
    throw {
      message: "Password is required",
    };
  }
  const hashedPassword = await bcrypt.hash(data.password, 10);

  return await userModel.findByIdAndUpdate(
    id,
    { password: hashedPassword },
    {
      new: true,
    },
  );
};
//! Update Auth User  password Service
const UpdateAuthUserPassword = async (id, data) => {
  const user = await userModel.findById(id);

  const isPasswordValid = await bcrypt.compare(
    data.currentPassword,
    user.password,
  );

  if (!isPasswordValid) {
    throw {
      message: "Incorrect Password",
    };
  }

  const hashedPassword = await bcrypt.hash(data.newPassword, 10);

  return await userModel.findByIdAndUpdate(
    id,
    { password: hashedPassword },
    {
      new: true,
    },
  );
};

//!Update Profile Image   service
const updateProfileImage = async (id, file) => {
  const uploadedFiles = await uploadFiles([file]);

  const user = await userModel.findByIdAndUpdate(
    id,
    {
      profileImageUrl: uploadedFiles[0].secure_url,
    },
    { new: true },
  );

  return user;
};

//! Delete User Service
const deleteUser = async (id) => {
  await userModel.findByIdAndDelete(id);
};

export default {
  createUser,
  getUsers,
  getAuthUser,
  getUserById,
  updateUser,
  UpdatePassword,
  UpdateAuthUserPassword,
  updateProfileImage,
  deleteUser,
};
