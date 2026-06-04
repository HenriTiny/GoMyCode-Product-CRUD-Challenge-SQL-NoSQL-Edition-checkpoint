module.exports = function (pool) {
    const express = require('express');
    const router = express.Router();

    router.post('/products', async (req, res) => {
        try {
            const { name, price, category, inStock } = req.body;
            const [result] = await pool.execute(
                'INSERT INTO products (name, price, category, inStock) VALUES (?, ?, ?, ?)',
                [name, price, category || null, inStock === undefined ? 1 : inStock ? 1 : 0]
            );
            const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [result.insertId]);
            res.status(201).json(rows[0]);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    router.get('/products', async (req, res) => {
        try {
            const [rows] = await pool.execute('SELECT * FROM products');
            res.json(rows);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    router.get('/products/:id', async (req, res) => {
        try {
            const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [req.params.id]);
            if (!rows.length) return res.status(404).json({ error: 'Not found' });
            res.json(rows[0]);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    router.put('/products/:id', async (req, res) => {
        try {
            const { name, price, category, inStock } = req.body;
            const [result] = await pool.execute(
                'UPDATE products SET name = ?, price = ?, category = ?, inStock = ? WHERE id = ?',
                [name, price, category || null, inStock === undefined ? 1 : inStock ? 1 : 0, req.params.id]
            );
            const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [req.params.id]);
            if (!rows.length) return res.status(404).json({ error: 'Not found' });
            res.json(rows[0]);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    router.delete('/products/:id', async (req, res) => {
        try {
            const [result] = await pool.execute('DELETE FROM products WHERE id = ?', [req.params.id]);
            if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
            res.status(204).end();
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    return router;
};
