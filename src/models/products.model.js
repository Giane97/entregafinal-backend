import { db } from '../config/firebase.config.js';

const COLLECTION = 'products';

// Obtener todos los productos
export const getAllProducts = async () => {
  try {
    const snapshot = await db.collection(COLLECTION).get();
    const products = [];
    snapshot.forEach(doc => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  } catch (error) {
    console.error('Error al obtener productos:', error);
    throw new Error('Error al obtener productos de la base de datos');
  }
};

// Obtener un producto por ID
export const getProductById = async (id) => {
  try {
    const doc = await db.collection(COLLECTION).doc(id).get();
    if (!doc.exists) {
      return null;
    }
    return { id: doc.id, ...doc.data() };
  } catch (error) {
    console.error('Error al obtener producto por ID:', error);
    throw new Error('Error al obtener producto de la base de datos');
  }
};

// Crear un nuevo producto
export const createProduct = async (productData) => {
  try {
    const docRef = await db.collection(COLLECTION).add({
      ...productData,
      createdAt: new Date().toISOString(),
    });
    const newDoc = await docRef.get();
    return { id: newDoc.id, ...newDoc.data() };
  } catch (error) {
    console.error('Error al crear producto:', error);
    throw new Error('Error al crear producto en la base de datos');
  }
};

// Eliminar un producto por ID
export const deleteProduct = async (id) => {
  try {
    const docRef = db.collection(COLLECTION).doc(id);
    const doc = await docRef.get();
    if (!doc.exists) {
      return false;
    }
    await docRef.delete();
    return true;
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    throw new Error('Error al eliminar producto de la base de datos');
  }
};
