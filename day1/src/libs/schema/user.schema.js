import * as z from "zod";
import { emailRegex, passwordRegex } from "../../constants/regex.js";
import {
  ROLE_ADMIN,
  ROLE_CUSTOMER,
  ROLE_MERCHANT,
} from "../../constants/roles.js";

const addressSchema = z.object({
  city: z.string().min(1, "City is required"),
  province: z.string().min(1, "Province is required"),
  street: z.string().min(1, "Street is required"),
  country: z.string().min(1, "Country is required"),
});

export { addressSchema };

const userSchema = z.object({
  name: z.string().min(1, "Name is required"),

  email: z
    .string()
    .email("Please provide a valid email")
    .check(z.regex(emailRegex, { error: "The email must be formatted " })),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .check(
      z.minLength(8, { error: "password length must be greater than 8 " }),
      z.maxLength(100),
      z.regex(passwordRegex, {
        error:
          "password must contain uppercase , lowercase , number and special characters",
      }),
    ),

  roles: z
    .array(z.enum([ROLE_CUSTOMER, ROLE_ADMIN, ROLE_MERCHANT]))
    .default([ROLE_CUSTOMER]),

  phone: z.string().min(1, "Phone number is required"),

  address: addressSchema,
});

const updatePasswordSchema = z.object({
  currentPassword: z.string(),
  newPassword: z
    .string({ error: "Password is required." })
    .trim()
    .check(
      z.maxLength(100),
      z.regex(passwordRegex, {
        error:
          "Password must contain uppercase, lowercase, number and special characters. Length must be greater than 6.",
      }),
    ),
});

export default { userSchema, updatePasswordSchema };
