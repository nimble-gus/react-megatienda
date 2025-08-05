const express = require('express');
const router = express.Router();
const pool = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// ✅ Verificar que JWT_SECRET esté definida
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    console.error('❌ ERROR: JWT_SECRET no está definida en las variables de entorno');
    process.exit(1);
}

// Registro
router.post('/register', async (req, res) => {
    const { nombre, correo, contraseña } = req.body;
    try {
        // Verificar si el usuario ya existe
        const [existingUser] = await pool.query('SELECT * FROM usuarios WHERE correo = ?', [correo]);
        if (existingUser.length > 0) {
            return res.status(400).json({ error: 'El correo ya está registrado' });
        }

        const hashedPassword = await bcrypt.hash(contraseña, 10);
        const [result] = await pool.query(
            'INSERT INTO usuarios (nombre, correo, contraseña, rol) VALUES (?, ?, ?, ?)',
            [nombre, correo, hashedPassword, 'cliente']
        );

        // ✅ Crear token automáticamente al registrarse
        const newUser = {
            id: result.insertId,
            nombre,
            correo,
            rol: 'cliente'
        };

        const token = jwt.sign(
            { id: newUser.id, correo: newUser.correo }, 
            JWT_SECRET, 
            { expiresIn: '24h' }
        );

        res.json({ 
            message: 'Usuario registrado correctamente', 
            token, 
            user: newUser 
        });
    } catch (err) {
        console.error('Error en registro:', err);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// Login
router.post('/login', async (req, res) => {
    const { correo, contraseña } = req.body;
    try {
        const [rows] = await pool.query('SELECT * FROM usuarios WHERE correo = ?', [correo]);
        if (rows.length === 0) {
            return res.status(400).json({ error: 'Usuario no encontrado' });
        }

        const validPassword = await bcrypt.compare(contraseña, rows[0].contraseña);
        if (!validPassword) {
            return res.status(400).json({ error: 'Contraseña incorrecta' });
        }

        // ✅ No enviar la contraseña en la respuesta
        const { contraseña: _, ...userWithoutPassword } = rows[0];

        const token = jwt.sign(
            { id: userWithoutPassword.id, correo: userWithoutPassword.correo }, 
            JWT_SECRET, 
            { expiresIn: '24h' }
        );

        res.json({ 
            message: 'Login exitoso', 
            token, 
            user: userWithoutPassword 
        });
    } catch (err) {
        console.error('Error en login:', err);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

module.exports = router;