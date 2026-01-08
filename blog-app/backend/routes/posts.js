import express from 'express';
import { pool } from '../db.js';
import { auth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', auth, async (req, res) => {
 const { rows } = await pool.query(
  'SELECT * FROM posts WHERE user_id=$1',
  [req.user.id]
 );
 res.json(rows);
});

router.post('/', auth, async (req, res) => {
 const { title, category, content } = req.body;
 await pool.query(
  'INSERT INTO posts(user_id,title,category,content) VALUES($1,$2,$3,$4)',
  [req.user.id, title, category, content]
 );
 res.sendStatus(201);
});

export default router;
