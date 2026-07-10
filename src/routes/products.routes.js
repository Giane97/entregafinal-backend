import { Router } from 'express';
import * as productController from '../controllers/products.controller.js';
import { verificarToken } from '../middlewares/auth.middleware.js';

const router = Router();

// Todas las rutas de productos requieren autenticación
router.use(verificarToken);

router.get('/products', productController.getProducts);
router.get('/products/:id', productController.getProductById);
router.post('/products/create', productController.createProduct);
router.delete('/products/:id', productController.deleteProduct);

export default router;