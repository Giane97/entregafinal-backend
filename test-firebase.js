// test-firebase.js
import * as admin from 'firebase-admin';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('📂 Leyendo archivo de credenciales...');

try {
  // Leer el archivo JSON desde la raíz
  const serviceAccount = JSON.parse(
    readFileSync(join(__dirname, 'serviceAccountKey.json'), 'utf8')
  );

  // Inicializar Firebase Admin SDK
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  }

  const db = admin.firestore();

  // Probar conexión: intentar leer la colección "products"
  db.collection('products').limit(1).get()
    .then(snapshot => {
      console.log('✅ Conexión exitosa a Firestore');
      console.log(`📁 Productos encontrados: ${snapshot.size}`);
      console.log('🎉 Todo listo para usar la API');
    })
    .catch(err => {
      console.error('❌ Error al leer productos:', err.message);
    });

} catch (error) {
  console.error('❌ Error general:', error.message);
  console.log('Asegúrate de que el archivo "serviceAccountKey.json" esté en la raíz del proyecto.');
}