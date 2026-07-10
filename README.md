# 🛒 PROYECTO FINAL - API

API REST desarrollada con **Node.js + Express** para gestionar productos de una tienda.  
Usa **Firestore** como base de datos y **JWT** para autenticación.

---

## 🚀 Tecnologías

- Node.js + Express
- Firebase Admin SDK (Firestore)
- JSON Web Token (JWT)
- dotenv + CORS

---

## ⚙️ Instalación

### 1. Instalar dependencias

Clonar el repositorio e instalar dependencias:
```bash
npm install

```

### 2. Variables de entorno (.env)
Crear archivo .env en la raíz:
```bash
env
PORT=3000
JWT_SECRET=mi_clave_secreta
Credenciales de Firebase
```


### 3. Credenciales de Firebase
1. Ve a Firebase Console → Cuentas de servicio → Generar nueva clave privada.

2. Descarga el archivo JSON.

3. Guárdalo en la raíz del proyecto con el nombre serviceAccountKey.json.

### 4. Reglas de Firestore (modo prueba)

En Firebase Console → Firestore → Reglas, pega:
```bash

javascript
rules_version = '2';
service cloud.firestore {
  match /{document=**} {
    allow read, write: if true;
  }
}

```


## 📁 Estructura del Proyecto

```bash

src/
├── config/         # firebase.config.js
├── controllers/    # auth y products
├── services/       # lógica de negocio
├── models/         # acceso a Firestore
├── routes/         # endpoints
└── middlewares/    # verificación de JWT
```

▶️ Uso
# Iniciar servidor
```bash
npm run start
```

# Modo desarrollo (recarga automática)
```bash
npm run dev
```
Servidor disponible en: http://localhost:3000

### 🔗 Endpoints

### Autenticación

| Método | Ruta | Body |
|--------|------|------|
| `POST` | `/auth/login` | `{ "email": "admin@example.com", "password": "123456" }` |

**Respuesta exitosa:**

```bash
json
{
  "message": "Login exitoso",
  "token": "eyJ..."
}
```

### Productos (requieren `Authorization: Bearer <token>`)

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/products` | Lista todos los productos. |
| `GET` | `/api/products?category=Zapatillas` | Filtra por categoría (sensible a mayúsculas). |
| `GET` | `/api/products/:id` | Obtiene un producto por ID. |
| `POST` | `/api/products/create` | Crea un producto. |
| `DELETE` | `/api/products/:id` | Elimina un producto. |

**Ejemplo de creación (POST):**

```bash

json
{
  "name": "Computadora",
  "price": 15000.00,
  "stock": 5,
  "category": "Computadoras"
}
```
## 🚨 Códigos de error

| Código | Significado |
|--------|-------------|
| `200` | OK |
| `201` | Creado |
| `400` | Faltan datos |
| `401` | Token no enviado |
| `403` | Token inválido |
| `404` | No encontrado |
| `500` | Error interno |

## 📌 Notas importantes

- El archivo `serviceAccountKey.json` **no debe subirse a GitHub**.
- Los usuarios de login están fijos en el código (solo demo): `admin@example.com` / `123456`.

---

## 👨‍💻 Autor

**Gianella Saravia**  
---

📅 Proyecto final - Back-End con Node.js (2026)



