const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authorize } = require('../middleware/auth');

router.get('/', async (req, res, next) => {
  try {
    const { search } = req.query;
    let query = db('courses');
    if (search) {
      query = query.where(function() {
        this.where('name_ar', 'like', `%${search}%`)
          .orWhere('name_en', 'like', `%${search}%`)
          .orWhere('code', 'like', `%${search}%`);
      });
    }
    const rows = await query.orderBy('code');
    res.json(rows);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const row = await db('courses').where('id', req.params.id).first();
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  } catch (e) { next(e); }
});

router.get('/check-duplicate', async (req, res, next) => {
  try {
    const { name_en, code } = req.query;
    const existing = await db('courses').where(function() {
      if (name_en) this.orWhere('name_en', name_en);
      if (code) this.orWhere('code', code);
    }).first();
    res.json({ exists: !!existing, course: existing || null });
  } catch (e) { next(e); }
});

router.post('/', authorize('admin', 'coordinator', 'supervisor'), async (req, res, next) => {
  try {
    const existing = await db('courses').where('code', req.body.code).first();
    if (existing) {
      return res.status(409).json({ error: 'Course with this code already exists', existing });
    }
    const [id] = await db('courses').insert(req.body);
    res.json({ id, ...req.body });
  } catch (e) { next(e); }
});

router.put('/:id', authorize('admin', 'coordinator', 'supervisor'), async (req, res, next) => {
  try {
    await db('courses').where('id', req.params.id).update(req.body);
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (e) { next(e); }
});

router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('courses').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

module.exports = router;
