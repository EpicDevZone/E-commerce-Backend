import express from "express";
const router = express.Router();
import productController from "../controllers/product.controller.js";
import auth from "../middlewares/auth.middleware.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.middleware.js";
import validate from "../middlewares/validator.middlleware.js";
import productSchema from "../libs/schema/product.schema.js";

 

//!create product  route
router.post(
  "/",
  auth,
  // roleBasedAuth("MERCHANT"),
  validate(productSchema),
  productController.createProduct,
);

//! get all product route
router.get(
  "/",
  auth,
  // roleBasedAuth("MERCHANT"),
  productController.getProduct,
);

//!get brands of all products created route
router.get(
  "/brands",
  auth,
  // roleBasedAuth("MERCHANT"),
  productController.getBrands,
);
//!get category of all products created route
router.get(
  "/categories",
  auth,
  // roleBasedAuth("MERCHANT"),
  productController.getCategories,
);

//!get product by Id route
router.get(
  "/:id",
  auth,
  // roleBasedAuth("MERCHANT"),
  productController.getProductById,
);

//!Update Product route
router.put(
  "/:id",
  auth,
  // roleBasedAuth("MERCHANT"),
  productController.updateProduct,
);

//!Delete product route
router.delete(
  "/:id",
  auth,
  // roleBasedAuth("MERCHANT"),
  productController.deleteProduct,
);

export default router;
