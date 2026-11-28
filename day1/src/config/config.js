import dotenv from "dotenv";
dotenv.config();

const config = {
  appUrl: process.env.APP_URL || "",
  port: process.env.PORT || 9000,
  mongoURI: process.env.MONGO_URI || "",
  jwtSecret: process.env.JWT_SECRET || "",
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
    apiKey: process.env.CLOUDINARY_API_KEY || "",
    apiSecret: process.env.CLOUDINARY_SECRET || "",
  },
  resendApiKey: process.env.RESEND_API_KEY || "",
  geminiApiKey: process.env.GEMINI_API_KEY || "",
  khalti: {
    apiUrl: process.env.KHALTI_API_URL || "",
    secretKey: process.env.KHALTI_SECRET_KEY || "",
    returnUrl: process.env.KHALTI_RETURN_URL || "",
  },
  stripeSecretKey: process.env.STRIPE_SECRET_KEY || "",
};
export default config;
