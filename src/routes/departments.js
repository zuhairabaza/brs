const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authorize } = require('../middleware/auth');

router.get('/', async (req, res, next) => {
  try {
    const rows = await db('departments').select('departments.*', 'colleges.name_ar as college_name_ar')
      .join('colleges', 'departments.college_id', 'colleges.id');
    res.json(rows);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const row = await db('departments').where('id', req.params.id).first();
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  } catch (e) { next(e); }
});

router.get('/by-college/:collegeId', async (req, res, next) => {
  try {
    const rows = await db('departments').where('college_id', req.params.collegeId);
    res.json(rows);
  } catch (e) { next(e); }
});

router.post('/', authorize('admin', 'coordinator'), async (req, res, next) => {
  try {
    const [id] = await db('departments').insert(req.body);
    res.json({ id, ...req.body });
  } catch (e) { next(e); }
});

router.put('/:id', authorize('admin', 'coordinator'), async (req, res, next) => {
  try {
    await db('departments').where('id', req.params.id).update(req.body);
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (e) { next(e); }
});

router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('departments').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

module.exports = router;
