const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/sales?start=YYYY-MM-DD&end=YYYY-MM-DD
router.get('/', async (req, res) => {
    try {
        const { start, end } = req.query;
        let query = `
            SELECT o.id, o.fecha, o.total, u.nombre AS cliente
            FROM ordenes o
            JOIN usuarios u ON o.usuario_id = u.id
        `;
        const params = [];

        if (start && end) {
            query += ` WHERE o.fecha BETWEEN ? AND ?`;
            params.push(start, end);
        }

        query += ` ORDER BY o.fecha DESC`;

        const [rows] = await pool.query(query, params);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// KPI básicos
router.get('/kpis', async (req, res) => {
    try {
        const [totalVentas] = await pool.query(`SELECT SUM(total) AS total FROM ordenes`);
        const [totalPedidos] = await pool.query(`SELECT COUNT(*) AS total FROM ordenes`);
        const [totalClientes] = await pool.query(`SELECT COUNT(*) AS total FROM usuarios`);

        res.json({
            totalVentas: totalVentas[0].total || 0,
            totalPedidos: totalPedidos[0].total || 0,
            totalClientes: totalClientes[0].total || 0
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
