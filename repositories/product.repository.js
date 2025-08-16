import Product from "../models/ProductModel.js";

export async function getAllProducts() {
  return Product.find();
}

export async function createProduct(data) {
  const product = new Product(data);
  return product.save();
}

export async function updateProduct(id, data) {
  return Product.findByIdAndUpdate(id, data, { new: true, runValidators: true });
}

export async function deleteProduct(id) {
  return Product.findByIdAndDelete(id);
}