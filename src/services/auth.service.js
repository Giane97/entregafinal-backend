import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const USUARIOS = [
  { email: 'admin@example.com', password: '123456' },
];

export const loginUser = async (email, password) => {
  const usuario = USUARIOS.find(u => u.email === email && u.password === password);
  if (!usuario) {
    throw new Error('Credenciales inválidas');
  }

  const token = jwt.sign(
    { email: usuario.email },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  return { 
    message: 'Login exitoso', 
    token: token  
  };
};