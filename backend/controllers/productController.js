const pool = require('../db');

// Obtener todos los productos
const getProducts = async (req, res) => {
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
};

// Obtener un solo producto por ID
const getProductById = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM productos WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Producto no encontrado' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Crear producto
const createProduct = async (req, res) => {
    try {
        const { sku, nombre, descripcion, url_imagen, categoria_id } = req.body;
        const [result] = await pool.query(
            'INSERT INTO productos (sku, nombre, descripcion, url_imagen, categoria_id) VALUES (?, ?, ?, ?, ?)',
            [sku, nombre, descripcion, url_imagen, categoria_id]
        );
        res.status(201).json({ id: result.insertId, message: 'Producto creado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Actualizar producto
const updateProduct = async (req, res) => {
    try {
        const { sku, nombre, descripcion, url_imagen, categoria_id } = req.body;
        const [result] = await pool.query(
            'UPDATE productos SET sku=?, nombre=?, descripcion=?, url_imagen=?, categoria_id=? WHERE id=?',
            [sku, nombre, descripcion, url_imagen, categoria_id, req.params.id]
        );
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Producto no encontrado' });
        res.json({ message: 'Producto actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Eliminar producto
const deleteProduct = async (req, res) => {
    try {
        const [result] = await pool.query('DELETE FROM productos WHERE id=?', [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Producto no encontrado' });
        res.json({ message: 'Producto eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
