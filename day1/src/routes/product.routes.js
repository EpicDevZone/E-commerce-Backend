import express from "express";
const router = express.Router();
import productController from "../controllers/product.controller.js";
import auth from "../middlewares/auth.middleware.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.middleware.js";
import validate from "../middlewares/validator.middlleware.js";
import productSchema from "../libs/schema/product.schema.js";

//! create product route
router.post(
  "/",
  auth,
  roleBasedAuth("MERCHANT", "ADMIN"),
  validate(productSchema),
  productController.createProduct,
);

//! get all products route (public)
router.get("/", productController.getProduct);

//! get brands of all products route (public)
router.get("/brands", productController.getBrands);

//! get categories of all products route (public)
router.get("/categories", productController.getCategories);

//! get total count route (public) - keep before "/:id"
router.get("/total-count", productController.getTotalCount);

//! get product by id route (public)
router.get("/:id", productController.getProductById);

//! update product route
router.put(
  "/:id",
  auth,
  roleBasedAuth("MERCHANT", "ADMIN"),
  productController.updateProduct,
);

//! delete product route
router.delete(
  "/:id",
  auth,
  roleBasedAuth("MERCHANT", "ADMIN"),
  productController.deleteProduct,
);

export default router;