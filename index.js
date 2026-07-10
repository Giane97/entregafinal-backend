// index.js
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

import authRoutes from './src/routes/auth.routes.js';
import productsRoutes from './src/routes/products.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// 🔥 RUTAS: authRoutes SIN prefijo, productsRoutes CON prefijo /api
app.use('/', authRoutes);          // /auth/login
app.use('/api', productsRoutes);   // /api/products, /api/products/create, etc.

// Ruta de prueba
app.get('/up', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor activo' });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});