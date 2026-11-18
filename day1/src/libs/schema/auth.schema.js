import * as z from "zod";
const loginSchema = z.object({
  email: z.email({
    error: (data) =>
      data.input ? "Invalid email address." : "Email address is required.",
  }),
  password: z.string({ error: "Password is required." }),
});

const forgotPasswordSchema = z.object({
  email: z.email({
    error: (data) =>
      data.input ? "Invalid email address." : "Email address is required.",
  }),
});

const resetPasswordSchema = z.object({
  password: z.string({ error: "Password is required." }),
  user: z.string(),
  token: z.string(),
});

export  {
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
};
