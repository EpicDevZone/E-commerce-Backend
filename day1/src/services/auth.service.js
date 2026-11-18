import userModel from "../models/User.model.js";
import bcrypt from "bcryptjs";
import resetPasswordModel from "../models/resetPassword.model.js";
import config from "../config/config.js";
import crypto from "crypto";
import SendEmail from "../utils/emailSend.js";

//!login service
const login = async (data) => {
  const user = await userModel.findOne({
    $or: [{ email: data?.email }, { phone: data?.phone }],
  });

  if (!user) {
    throw {
      message: "User Not Found.",
    };
  }

  if (!user.isActive) {
    throw {
      statusCode: 403,
      message: "User Disabled",
    };
  }

  const isPasswordValid = await bcrypt.compare(data.password, user.password);

  if (!isPasswordValid) {
    throw {
      message: "Invalid Credentials",
    };
  }

  return {
    _id: user._id,
    name: user.name,
    address: user.address,
    phone: user.phone,
    email: user.email,
    roles: user.roles,
    isActive: user.isActive,
    profileImageUrl: user?.profileImageUrl,
  };
};

//!register Service

const register = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 12);
  const user = await userModel.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
    phone: data.phone,
    address: data.address,
  });

  return {
    _id: user._id,
    name: user.name,
    address: user.address,
    phone: user.phone,
    email: user.email,
    roles: user.roles,
    profileImageUrl: user?.profileImageUrl,
  };
};

//! Forgot Password Service
const forgotPassword = async (data) => {
  const user = await userModel.findOne({ email: data?.email });

  if (!user) {
    throw {
      statusCode: 404,
      message: "User Not Found",
    };
  }

  // Generate reset token
  const token = crypto.randomUUID();

  // Store reset token
  await resetPasswordModel.create({
    user: user._id,
    token,
    expiresAt: new Date(Date.now() + 15 * 60 * 1000),
  });

  // Generate reset password link
  const resetPasswordLink = `${config.appUrl}/reset-password?user=${user._id}&token=${token}`;

  // HTML email template
  const html = `
    <div style="font-family: Arial; padding: 20px;">
      <h2>Reset Your Password</h2>

      <p>Hello ${user.name},</p>

      <p>We received a request to reset your password.</p>

      <a href="${resetPasswordLink}"
         style="background-color: #2563eb;
                color: white;
                padding: 12px 20px;
                text-decoration: none;
                border-radius: 5px;">
        Reset Password
      </a>

      <p>This link will expire in 15 minutes.</p>

      <p>If you did not request this, please ignore this email.</p>
    </div>
  `;

  // Send email
  await SendEmail({
    to: data.email,
    subject: "Reset Your Password",
    html,
  });

  return {
    message: "Password Reset Link Sent Successfully",
  };
};

//! reset Password service
const resetPassword = async (data) => {
  const resetPasswordData = await resetPasswordModel
    .findOne({
      user: data.user,
      token: data.token,
      expiresAt: { $gt: new Date() },
    })
    .sort({ createdAt: -1 });
  console.log(resetPasswordData.token, data.token);

  if (!resetPasswordData || resetPasswordData.token != data.token) {
    throw {
      message: "Invalid token or expired link",
    };
  }
  if (resetPasswordData.isUsed) {
    throw {
      message: "Link is already Used",
    };
  }
  const hashedPassword = await bcrypt.hash(data.password, 12);
  const user = await userModel.findByIdAndUpdate(data.user, {
    password: hashedPassword,
  });

  const usedData = await resetPasswordModel.findByIdAndUpdate(
    resetPasswordData._id,
    {
      isUsed: true,
    },
    { new: true },
  );
  console.log(usedData);

  return;
  {
    message: "Password reset successful";
  }
};

export default { login, register, forgotPassword, resetPassword };
