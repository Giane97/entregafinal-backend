import * as authService from '../services/auth.service.js';

export const login = async (req, res) => {
  try {
    console.log("📥 Body recibido:", req.body); 
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ mensaje: 'Email y password son requeridos' });
    }
    const result = await authService.loginUser(email, password);

    console.log("📤 Token enviado:", result.token);

        res.json(result);
  } catch (error) {
    res.status(401).json({ mensaje: error.message });
  }
};