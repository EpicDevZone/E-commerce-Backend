import formatProductprompt from "../helpers/productPrompt.js";
import productModel from "../models/Product.model.js";
import uploadFiles from "../utils/fileUploader.js";
import promptAI from "../utils/prompt.js";

//!create product service
const createProduct = async (data, userId, files) => {
  const uploadedFiles = files?.length ? await uploadFiles(files) : [];

  console.log("1");
  let description = data?.description;
  if (!description) {
    const descriptionPrompt = formatProductprompt(data);

    description = await promptAI(descriptionPrompt);
  }
 
  console.log("2");
   const product = await productModel.create({
    ...data,
    createdBy: userId,
    imageUrls: uploadedFiles.map((item) => item.url),
    description,
  });

  console.log(product);
  return product;
};

//! get All product Service
const getProducts = async () => {
  const products = await productModel.find();

  return products;
};

//!get product by Id service
const getProductById = async (id) => {
  const product = await productModel.findById(id);

  if (!product) {
    throw {
      message: "Product Not Found",
    };
  }

  return product;
};
//!Update  product  service
const updateProduct = async (id, data, userId, files) => {
  const product = await productModel.findById(id);

  if (!product) {
    throw {
      message: "Product Not Found",
    };
  }
  //?owner product
  if (product.createdBy.toString() !== userId) {
    throw {
      message: "Access Denied",
    };
  }

  //?Maintain Automicity (for all or none ) Ex: while change name no change Pic

  const updateData = data;

  if (files && files.length > 0) {
    const uploadedFiles = await uploadFiles(files);
    updateData.imageUrls = uploadedFiles.map((item) => item.url);
  }

  return await productModel.findByIdAndUpdate(id, updateData, { new: true });
};
//!Delete  product  service
const deleteProduct = async (id, userId) => {
  const product = await productModel.findById(id);

  if (!product) {
    throw {
      message: "Product Not Found",
    };
  }

  //?owner product
  if (product.createdBy.toString() !== userId) {
    throw {
      message: "Access Denied",
    };
  }

  await productModel.findByIdAndDelete(id);

  return {
    message: "product Deleted succsessfully",
  };
};

//! get brand of  All product Service
const getBrands = async () => {
  const brands = await productModel.distinct("brand");

  return brands;
};
//! get category of  All product Service
const getCategories = async () => {
  const categories = await productModel.distinct("category");

  return categories;
};

//? get total count service 
const getTotalCount = async () => {
  return await productModel.countDocuments();
};

export default {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getBrands,
  getCategories,
  getTotalCount,
};
