const express = require('express');
const router = express.Router();
const pool = require('../db');

// Insertar producto + stock (color_id, cantidad, precio)
router.post('/full', async (req, res) => {
    const connection = await pool.getConnection();
    try {
        const { sku, nombre, descripcion, url_imagen, categoria_id, stock } = req.body;

        await connection.beginTransaction();

        // 1. Insertar producto
        const [productResult] = await connection.query(
            'INSERT INTO productos (sku, nombre, descripcion, url_imagen, categoria_id) VALUES (?, ?, ?, ?, ?)',
            [sku, nombre, descripcion, url_imagen, categoria_id]
        );
        const productId = productResult.insertId;

        // 2. Insertar stock (relación producto-color)
        for (const s of stock) {
            await connection.query(
                'INSERT INTO stock_detalle (producto_id, color_id, cantidad, precio) VALUES (?, ?, ?, ?)',
                [productId, s.color_id, s.cantidad, s.precio]
            );
        }

        await connection.commit();
        res.json({ message: 'Producto y stock creados correctamente', productId });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ error: error.message });
    } finally {
        connection.release();
    }
});

// Obtener todos los productos (con categoría opcional)
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT p.*, c.nombre AS categoria
            FROM productos p
            LEFT JOIN categorias c ON p.categoria_id = c.id
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
