const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authorize } = require('../middleware/auth');

router.get('/', async (req, res, next) => {
  try {
    const { assignment_id, period_id, date } = req.query;
    let query = db('weekly_entries')
      .join('teaching_assignments', 'weekly_entries.assignment_id', 'teaching_assignments.id')
      .join('courses', 'teaching_assignments.course_id', 'courses.id')
      .join('cohorts', 'teaching_assignments.cohort_id', 'cohorts.id')
      .select('weekly_entries.*', 'courses.name_ar as course_name_ar', 'courses.name_en as course_name_en', 'courses.code as course_code', 'cohorts.name as cohort_name');
    if (assignment_id) query = query.where('weekly_entries.assignment_id', assignment_id);
    if (period_id) query = query.where('weekly_entries.period_id', period_id);
    if (date) query = query.where('weekly_entries.date', date);
    const rows = await query;
    res.json(rows);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const row = await db('weekly_entries').where('id', req.params.id).first();
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  } catch (e) { next(e); }
});

router.post('/', authorize('admin', 'coordinator'), async (req, res, next) => {
  try {
    const existing = await db('weekly_entries')
      .where({ assignment_id: req.body.assignment_id, period_id: req.body.period_id }).first();
    if (existing) {
      await db('weekly_entries').where('id', existing.id).update(req.body);
      return res.json({ id: existing.id, ...req.body, updated: true });
    }
    const [id] = await db('weekly_entries').insert(req.body);
    res.json({ id, ...req.body });
  } catch (e) { next(e); }
});

router.put('/:id', authorize('admin', 'coordinator'), async (req, res, next) => {
  try {
    await db('weekly_entries').where('id', req.params.id).update(req.body);
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (e) { next(e); }
});

router.post('/copy/:fromPeriodId/:toPeriodId', authorize('admin', 'coordinator'), async (req, res, next) => {
  try {
    const sourceEntries = await db('weekly_entries').where('period_id', req.params.fromPeriodId);
    const toPeriod = Number(req.params.toPeriodId);
    let copied = 0;
    for (const entry of sourceEntries) {
      const exists = await db('weekly_entries')
        .where({ assignment_id: entry.assignment_id, period_id: toPeriod }).first();
      if (!exists) {
        await db('weekly_entries').insert({
          assignment_id: entry.assignment_id,
          period_id: toPeriod,
          lectures_count: entry.lectures_count,
          labs_count: entry.labs_count,
          midterm: false,
          sim: false,
          test: false,
          quiz: false,
          date: entry.date
        });
        copied++;
      }
    }
    res.json({ copied });
  } catch (e) { next(e); }
});

router.delete('/:id', authorize('admin', 'coordinator'), async (req, res, next) => {
  try {
    await db('weekly_entries').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

module.exports = router;
