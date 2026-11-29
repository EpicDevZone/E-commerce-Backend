import productService from "../services/product.service.js";
import uploadFiles from "../utils/fileUploader.js";

//! Create product controller
const createProduct = async (req, res) => {
  try {
    const createdProduct = await productService.createProduct(
      req.body,
      req.user.id,
      req.files || [],
    );

    res.status(201).json({
      message: "Product created successfully",
      product: createdProduct,
    });
  } catch (err) {
    res.status(400).json({
      message: "Failed to create product",
      error: err.message,
    });
  }
};

//! Get all products controller
const getProduct = async (req, res) => {
  try {
    const getProducts = await productService.getProducts();

    res.status(200).json(getProducts);
  } catch (err) {
    res.status(500).json({
      message: "Failed to retrieve products",
      error: err.message,
    });
  }
};

//! Get product by ID controller
const getProductById = async (req, res) => {
  try {
    const getProducts = await productService.getProductById(req.params.id);

    if (!getProducts) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(getProducts);
  } catch (err) {
    res.status(500).json({
      message: "Failed to retrieve product",
      error: err.message,
    });
  }
};

//! Update product controller
const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await productService.updateProduct(
      req.params.id,
      req.body,
      req.user.id,
      req.files,
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product not found or you do not have permission to update it",
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to update product",
      error: err.message,
    });
  }
};

//! Delete product controller
const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await productService.deleteProduct(
      req.params.id,
      req.user.id,
    );

    if (!deletedProduct) {
      return res.status(404).json({
        message: "Product not found or you do not have permission to delete it",
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
      product: deletedProduct,
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to delete product",
      error: err.message,
    });
  }
};

//! Get brands of all products controller
const getBrands = async (req, res) => {
  try {
    const brands = await productService.getBrands();

    res.status(200).json(brands);
  } catch (err) {
    res.status(500).json({
      message: "Failed to retrieve product brands",
      error: err.message,
    });
  }
};

//! Get categories of all products controller
const getCategories = async (req, res) => {
  try {
    const categories = await productService.getCategories();

    res.status(200).json(categories);
  } catch (err) {
    res.status(500).json({
      message: "Failed to retrieve product categories",
      error: err.message,
    });
  }
};
const getTotalCount = async (req, res) => {
  try {
    const brands = await productService.getTotalCount();

    res.json(brands);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export default {
  createProduct,
  getProduct,
  getProductById,
  updateProduct,
  deleteProduct,
  getBrands,
  getCategories,
  getTotalCount,
};
