import express from 'express';
import { pool } from '../db.js';
import { auth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', auth, async (req, res) => {
 const { rows } = await pool.query(
  'SELECT * FROM characters WHERE user_id=$1',
  [req.user.id]
 );
 res.json(rows);
});

router.post('/', auth, async (req, res) => {
 const c = req.body;
 await pool.query(
  `INSERT INTO characters(user_id,name,age,img,strength,intelligence,bravery,description)
   VALUES($1,$2,$3,$4,$5,$6,$7,$8)`,
  [req.user.id, c.name, c.age, c.img, c.strength, c.intelligence, c.bravery, c.description]
 );
 res.sendStatus(201);
});

export default router;
