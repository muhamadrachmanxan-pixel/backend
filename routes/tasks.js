const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET semua
router.get('/', async (req, res) => {
  const result = await pool.query('SELECT * FROM tasks');
  res.json(result.rows);
});

// GET by ID
router.get('/:id', async (req, res) => {
  const result = await pool.query(
    'SELECT * FROM tasks WHERE id=$1',
    [req.params.id]
  );

  if (result.rows.length === 0) {
    return res.status(404).json({ message: 'Task tidak ditemukan' });
  }

  res.json(result.rows[0]);
});

// POST
router.post('/', async (req, res) => {
  const { title, description } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ message: 'Title tidak boleh kosong' });
  }

  const result = await pool.query(
    'INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *',
    [title, description]
  );

  res.status(201).json(result.rows[0]);
});

// PUT
router.put('/:id', async (req, res) => {
  const { title, description, is_completed } = req.body;

  const result = await pool.query(
    'UPDATE tasks SET title=$1, description=$2, is_completed=$3 WHERE id=$4 RETURNING *',
    [title, description, is_completed, req.params.id]
  );

  if (result.rows.length === 0) {
    return res.status(404).json({ message: 'Task tidak ditemukan' });
  }

  res.json(result.rows[0]);
});

// DELETE
router.delete('/:id', async (req, res) => {
  const result = await pool.query(
    'DELETE FROM tasks WHERE id=$1 RETURNING *',
    [req.params.id]
  );

  if (result.rows.length === 0) {
    return res.status(404).json({ message: 'Task tidak ditemukan' });
  }

  res.json({ message: 'Task berhasil dihapus' });
});

module.exports = router;
