const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authorize } = require('../middleware/auth');

router.get('/', async (req, res, next) => {
  try {
    const { academic_year, semester } = req.query;
    let query = db('weekly_report_periods');
    if (academic_year) query = query.where('academic_year', academic_year);
    if (semester) query = query.where('semester', semester);
    const rows = await query.orderBy('week_number');
    res.json(rows);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const row = await db('weekly_report_periods').where('id', req.params.id).first();
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  } catch (e) { next(e); }
});

router.post('/', authorize('admin'), async (req, res, next) => {
  try {
    const [id] = await db('weekly_report_periods').insert(req.body);
    res.json({ id, ...req.body });
  } catch (e) { next(e); }
});

router.put('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('weekly_report_periods').where('id', req.params.id).update(req.body);
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (e) { next(e); }
});

router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('weekly_report_periods').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

module.exports = router;
