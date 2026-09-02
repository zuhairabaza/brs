const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authorize } = require('../middleware/auth');
const { readCampusId, assertCampusAllowed } = require('../middleware/campusScope');

router.get('/', async (req, res, next) => {
  try {
    const { assignment_id, cohort_id, day_of_week } = req.query;
    const campusId = readCampusId(req);
    let query = db('lecture_schedules')
      .join('teaching_assignments', 'lecture_schedules.assignment_id', 'teaching_assignments.id')
      .join('courses', 'teaching_assignments.course_id', 'courses.id')
      .join('cohorts', 'teaching_assignments.cohort_id', 'cohorts.id')
      .join('campuses', 'cohorts.campus_id', 'campuses.id')
      .select(
        'lecture_schedules.*',
        'courses.name_ar as course_name_ar',
        'courses.name_en as course_name_en',
        'courses.code as course_code',
        'cohorts.name as cohort_name',
        'cohorts.campus_id',
        'campuses.name_ar as campus_name',
        'teaching_assignments.cohort_id',
        'teaching_assignments.teaching_mode'
      );

    if (assignment_id) query = query.where('lecture_schedules.assignment_id', assignment_id);
    if (cohort_id) query = query.where('teaching_assignments.cohort_id', cohort_id);
    if (day_of_week) query = query.where('lecture_schedules.day_of_week', day_of_week);
    if (campusId) query = query.where('cohorts.campus_id', campusId);

    const rows = await query.orderBy('lecture_schedules.day_of_week', 'asc').orderBy('lecture_schedules.start_time', 'asc');

    for (const row of rows) {
      if (row.start_time) row.start_time = String(row.start_time).slice(0, 5);
      if (row.end_time) row.end_time = String(row.end_time).slice(0, 5);
      const instructors = await db('assignment_instructors')
        .join('instructors', 'assignment_instructors.instructor_id', 'instructors.id')
        .where('assignment_instructors.assignment_id', row.assignment_id)
        .select('instructors.id', 'instructors.first_name', 'instructors.last_name', 'instructors.title');
      row.instructors = instructors;
    }
    res.json(rows);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const row = await db('lecture_schedules').where('id', req.params.id).first();
    if (!row) return res.status(404).json({ error: 'Not found' });
    if (row.start_time) row.start_time = String(row.start_time).slice(0, 5);
    if (row.end_time) row.end_time = String(row.end_time).slice(0, 5);
    res.json(row);
  } catch (e) { next(e); }
});

router.post('/', authorize('admin', 'coordinator'), async (req, res, next) => {
  try {
    const { assignment_id, day_of_week, start_time, end_time, room } = req.body;
    if (!assignment_id || !day_of_week || !start_time || !end_time) {
      return res.status(400).json({ error: 'assignment_id, day_of_week, start_time, end_time are required' });
    }
    const assignment = await db('teaching_assignments').where('id', assignment_id).first();
    if (!assignment) return res.status(400).json({ error: 'التكليف غير موجود' });
    const cohort = await db('cohorts').where('id', assignment.cohort_id).first();
    if (!assertCampusAllowed(req, cohort && cohort.campus_id)) {
      return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع' });
    }
    const existing = await db('lecture_schedules')
      .where({ assignment_id, day_of_week, start_time }).first();
    if (existing) {
      await db('lecture_schedules').where('id', existing.id).update({ end_time, room: room || '' });
      return res.json({ id: existing.id, assignment_id, day_of_week, start_time, end_time, room, updated: true });
    }
    const [id] = await db('lecture_schedules').insert({ assignment_id, day_of_week, start_time, end_time, room: room || '' });
    res.json({ id, assignment_id, day_of_week, start_time, end_time, room });
  } catch (e) { next(e); }
});

router.post('/bulk', authorize('admin', 'coordinator'), async (req, res, next) => {
  try {
    const { records } = req.body;
    if (!records || !Array.isArray(records)) {
      return res.status(400).json({ error: 'records array is required' });
    }
    let saved = 0;
    for (const rec of records) {
      const assignment = await db('teaching_assignments').where('id', rec.assignment_id).first();
      if (!assignment) continue;
      const cohort = await db('cohorts').where('id', assignment.cohort_id).first();
      if (!assertCampusAllowed(req, cohort && cohort.campus_id)) continue;
      const existing = await db('lecture_schedules')
        .where({ assignment_id: rec.assignment_id, day_of_week: rec.day_of_week, start_time: rec.start_time }).first();
      if (existing) {
        await db('lecture_schedules').where('id', existing.id).update({
          end_time: rec.end_time,
          room: rec.room || ''
        });
      } else {
        await db('lecture_schedules').insert({
          assignment_id: rec.assignment_id,
          day_of_week: rec.day_of_week,
          start_time: rec.start_time,
          end_time: rec.end_time,
          room: rec.room || ''
        });
      }
      saved++;
    }
    res.json({ saved });
  } catch (e) { next(e); }
});

router.put('/:id', authorize('admin', 'coordinator'), async (req, res, next) => {
  try {
    const { assignment_id, day_of_week, start_time, end_time, room } = req.body;
    const current = await db('lecture_schedules').where('id', req.params.id).first();
    if (current) {
      const assignment = await db('teaching_assignments').where('id', current.assignment_id).first();
      const cohort = await db('cohorts').where('id', assignment && assignment.cohort_id).first();
      if (!assertCampusAllowed(req, cohort && cohort.campus_id)) {
        return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع' });
      }
    }
    const updateData = {};
    if (assignment_id !== undefined) updateData.assignment_id = assignment_id;
    if (day_of_week !== undefined) updateData.day_of_week = day_of_week;
    if (start_time !== undefined) updateData.start_time = start_time;
    if (end_time !== undefined) updateData.end_time = end_time;
    if (room !== undefined) updateData.room = room;
    await db('lecture_schedules').where('id', req.params.id).update(updateData);
    const updated = await db('lecture_schedules').where('id', req.params.id).first();
    res.json(updated);
  } catch (e) { next(e); }
});

router.delete('/:id', authorize('admin', 'coordinator'), async (req, res, next) => {
  try {
    const row = await db('lecture_schedules').where('id', req.params.id).first();
    if (!row) return res.status(404).json({ error: 'Not found' });
    const assignment = await db('teaching_assignments').where('id', row.assignment_id).first();
    const cohort = await db('cohorts').where('id', assignment && assignment.cohort_id).first();
    if (!assertCampusAllowed(req, cohort && cohort.campus_id)) {
      return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع' });
    }
    await db('lecture_schedules').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

router.delete('/bulk/:ids', authorize('admin', 'coordinator'), async (req, res, next) => {
  try {
    let ids = req.params.ids.split(',').map(Number);
    if (req.user.role === 'coordinator' && req.user.campus_id) {
      const scopedRows = await db('lecture_schedules')
        .join('teaching_assignments', 'lecture_schedules.assignment_id', 'teaching_assignments.id')
        .join('cohorts', 'teaching_assignments.cohort_id', 'cohorts.id')
        .whereIn('lecture_schedules.id', ids)
        .where('cohorts.campus_id', req.user.campus_id)
        .select('lecture_schedules.id');
      ids = scopedRows.map(r => r.id);
    }
    const deleted = await db('lecture_schedules').whereIn('id', ids).del();
    res.json({ deleted });
  } catch (e) { next(e); }
});

module.exports = router;
