import * as productModel from '../models/products.model.js';

export const getProducts = async () => {
  return await productModel.getAllProducts();
};

export const getProduct = async (id) => {
  const product = await productModel.getProductById(id);
  if (!product) {
    throw new Error('Producto no encontrado');
  }
  return product;
};

export const createProduct = async (productData) => {
  
  // Validaciones básicas (Requerimiento #5)
  const { title, price } = productData;
  if (!title || price === undefined) {
    throw new Error('Faltan datos: title y price son obligatorios');
  }
  return await productModel.createProduct(productData);
};

export const deleteProduct = async (id) => {
  const deleted = await productModel.deleteProduct(id);
  if (!deleted) {
    throw new Error('Producto no encontrado');
  }
  return { message: 'Producto eliminado correctamente' };
};
