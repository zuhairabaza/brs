const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authorize } = require('../middleware/auth');

// ===== Academic Years =====
router.get('/years', async (req, res, next) => {
  try {
    const rows = await db('academic_years').orderBy('start_date', 'desc');
    res.json(rows);
  } catch (e) { next(e); }
});

router.post('/years', authorize('admin'), async (req, res, next) => {
  try {
    if (req.body.is_active) {
      await db('academic_years').where('is_active', true).update({ is_active: false });
    }
    const [id] = await db('academic_years').insert(req.body);
    res.json({ id, ...req.body });
  } catch (e) { next(e); }
});

router.put('/years/:id', authorize('admin'), async (req, res, next) => {
  try {
    if (req.body.is_active) {
      await db('academic_years').where('is_active', true).whereNot('id', req.params.id).update({ is_active: false });
    }
    await db('academic_years').where('id', req.params.id).update(req.body);
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (e) { next(e); }
});

router.delete('/years/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('academic_years').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

// ===== Academic Terms =====
router.get('/terms', async (req, res, next) => {
  try {
    let q = db('academic_terms')
      .join('academic_years', 'academic_terms.academic_year_id', 'academic_years.id')
      .select('academic_terms.*', 'academic_years.name_ar as year_name_ar')
      .orderBy('academic_years.start_date', 'desc')
      .orderBy('academic_terms.term_order', 'asc');
    if (req.query.year_id) q = q.where('academic_terms.academic_year_id', req.query.year_id);
    const rows = await q;
    res.json(rows);
  } catch (e) { next(e); }
});

router.post('/terms', authorize('admin'), async (req, res, next) => {
  try {
    if (req.body.is_active) {
      await db('academic_terms').where('is_active', true).update({ is_active: false });
    }
    const [id] = await db('academic_terms').insert(req.body);
    res.json({ id, ...req.body });
  } catch (e) { next(e); }
});

router.put('/terms/:id', authorize('admin'), async (req, res, next) => {
  try {
    if (req.body.is_active) {
      await db('academic_terms').where('is_active', true).whereNot('id', req.params.id).update({ is_active: false });
    }
    await db('academic_terms').where('id', req.params.id).update(req.body);
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (e) { next(e); }
});

router.delete('/terms/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('academic_terms').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

// ===== Official Holidays =====
router.get('/holidays', async (req, res, next) => {
  try {
    let q = db('official_holidays')
      .join('academic_years', 'official_holidays.academic_year_id', 'academic_years.id')
      .select('official_holidays.*', 'academic_years.name_ar as year_name_ar')
      .orderBy('official_holidays.start_date', 'asc');
    if (req.query.year_id) q = q.where('official_holidays.academic_year_id', req.query.year_id);
    const rows = await q;
    res.json(rows);
  } catch (e) { next(e); }
});

router.post('/holidays', authorize('admin'), async (req, res, next) => {
  try {
    const [id] = await db('official_holidays').insert(req.body);
    res.json({ id, ...req.body });
  } catch (e) { next(e); }
});

router.put('/holidays/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('official_holidays').where('id', req.params.id).update(req.body);
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (e) { next(e); }
});

router.delete('/holidays/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('official_holidays').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

module.exports = router;
