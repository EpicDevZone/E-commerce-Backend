import mongoose from "mongoose";
import {
  ROLE_ADMIN,
  ROLE_CUSTOMER,
  ROLE_MERCHANT,
  ROLE_SUPER_ADMIN,
} from "../constants/roles.js";

const addressSchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },

    province: {
      type: String,
      required: [true, "Province is required"],
      trim: true,
    },

    street: {
      type: String,
      required: [true, "Street is required"],
      trim: true,
    },

    country: {
      type: String,
      required: [true, "Country is required"],
      trim: true,
    },
  },
  { _id: false },
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
    },

    roles: {
      type: [String],
      enum: [ROLE_CUSTOMER, ROLE_ADMIN, ROLE_MERCHANT, ROLE_SUPER_ADMIN],
      default: [ROLE_CUSTOMER],
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },

    address: {
      type: addressSchema,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    profileImageUrl: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const userModel = mongoose.model("User", userSchema);

export default userModel;
