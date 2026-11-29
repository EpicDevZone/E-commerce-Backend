import express from "express";
import config from "./config/config.js";
import connectDB from "./config/database.js";
import userRoutes from "./routes/user.routes.js";
import productRoutes from "./routes/product.routes.js";
import orderRoutes from "./routes/order.route.js";
import authRoutes from "./routes/auth.routes.js";
import logger from "./middlewares/logger.js";
import multer from "multer";
import connectCloudinary from "./config/cloudinary.js";
import SendEmail from "./utils/emailSend.js";
import cors from "cors";
import cookieParser from "cookie-parser";

//?initialize the app
const app = express();
app.set("trust proxy", 1);

const allowedOrigins = ["http://localhost:3000", process.env.CLIENT_URL];

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);

//! this is used instead of body-parser to parse the request body
app.use(cookieParser());
app.use(express.json());

//!file upload at RAM
const upload = multer({ storage: multer.memoryStorage() });

//! Looger global middleware
app.use(logger);

//!connect Database with the server
connectDB();

//! connect cloudinary with the server
connectCloudinary();

//?initialize the routes also for the file uplaods multer
app.use("/api/users", upload.single("image"), userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/products", upload.array("images", 5), productRoutes);
app.use("/api/orders", orderRoutes);

// //! Test route
// app.post("/send-email", async (req, res) => {
//   try {
//     await SendEmail({
//       from: "onboarding@resend.dev",
//       to: "sunilkathayat41@gmail.com",
//       subject: "Hello World",
//       html: "<p>Congrats on sending your <strong>first email</strong>!</p>",
//     });

//     res.json({ message: "Email send seccuessfully" });
//   } catch (error) {
//     console.log(error);
//   }
// });

//?start the server
if (!process.env.VERCEL) {
  app.listen(config.port, () => console.log(`Server is running on port ${config.port}`));
}


export default app;
