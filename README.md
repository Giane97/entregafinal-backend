Proyecto Final Back-End/Node-JS
API REST desarrollada en Node.js con Express que permite administrar el catálogo de productos de una tienda en línea. Habilita operaciones de lectura, creación, actualización y eliminación de productos almacenados en la nube mediante Firestore de Firebase, con autenticación basada en JWT.

Requisitos
Node.js instalado
Cuenta en Firebase con un proyecto de Firestore configurado
Instalación
npm install
Configuración
Crear un archivo .env en la raíz del proyecto con las siguientes variables (ver .env.example):

PORT=3000

FIREBASE_API_KEY=tu_api_key
FIREBASE_AUTH_DOMAIN=tu_auth_domain
FIREBASE_PROJECT_ID=tu_project_id
FIREBASE_STORAGE_BUCKET=tu_storage_bucket
FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
FIREBASE_APP_ID=tu_app_id

JWT_SECRET=tu_clave_secreta_para_jwt
Uso
Iniciar el servidor
npm run start
Iniciar en modo desarrollo (con recarga automática)
npm run dev
Ejecutar los tests
npm test
El servidor queda disponible en http://localhost:3000.

Endpoints
Autenticación
Login
POST /auth/login
Body:

{
  "email": "admin@example.com",
  "password": "admin123"
}
Devuelve un Bearer Token que debe incluirse en el header Authorization de las rutas protegidas.

Productos (rutas protegidas)
Todas las rutas de productos requieren el header:

Authorization: Bearer <token>
Obtener todos los productos
GET /api/products
Filtrar productos por categoría
GET /api/products?category=Zapatillas
La búsqueda es exacta y sensible a mayúsculas — "Zapatillas" no es igual a "zapatillas".

Obtener un producto por ID
GET /api/products/:id
Crear un producto
POST /api/products/create
Body:

