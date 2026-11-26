const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authorize } = require('../middleware/auth');
const { readCampusId, readCollegeId, writeCampusId, assertCampusAllowed, assertCollegeAllowed } = require('../middleware/campusScope');

async function getCohortForAssignment(assignment_id) {
  const assignment = await db('teaching_assignments').where('id', assignment_id).first();
  if (!assignment) return null;
  return db('cohorts')
    .join('curriculum_plans', 'cohorts.plan_id', 'curriculum_plans.id')
    .join('departments', 'curriculum_plans.department_id', 'departments.id')
    .where('cohorts.id', assignment.cohort_id)
    .select('cohorts.*', 'departments.college_id')
    .first();
}

function scopeOk(req, cohort) {
  return assertCampusAllowed(req, cohort && cohort.campus_id) &&
         assertCollegeAllowed(req, cohort && cohort.college_id);
}

router.get('/', async (req, res, next) => {
  try {
    const { assignment_id, period_id, date } = req.query;
    const campusId = readCampusId(req);
    const collegeId = readCollegeId(req);
    let query = db('weekly_entries')
      .join('teaching_assignments', 'weekly_entries.assignment_id', 'teaching_assignments.id')
      .join('courses', 'teaching_assignments.course_id', 'courses.id')
      .join('cohorts', 'teaching_assignments.cohort_id', 'cohorts.id')
      .join('curriculum_plans', 'cohorts.plan_id', 'curriculum_plans.id')
      .join('departments', 'curriculum_plans.department_id', 'departments.id')
      .select('weekly_entries.*', 'courses.name_ar as course_name_ar', 'courses.name_en as course_name_en', 'courses.code as course_code', 'cohorts.name as cohort_name', 'cohorts.campus_id');
    if (assignment_id) query = query.where('weekly_entries.assignment_id', assignment_id);
    if (period_id) query = query.where('weekly_entries.period_id', period_id);
    if (date) query = query.where('weekly_entries.date', date);
    if (collegeId) query = query.where('departments.college_id', collegeId);
    if (campusId) query = query.where('cohorts.campus_id', campusId);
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

router.post('/', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    const cohort = await getCohortForAssignment(req.body.assignment_id);
    if (!scopeOk(req, cohort)) {
      return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع أو الكلية' });
    }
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

router.put('/:id', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    const current = await db('weekly_entries').where('id', req.params.id).first();
    if (current) {
      const cohort = await getCohortForAssignment(current.assignment_id);
      if (!scopeOk(req, cohort)) {
        return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع أو الكلية' });
      }
    }
    await db('weekly_entries').where('id', req.params.id).update(req.body);
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (e) { next(e); }
});

router.post('/copy/:fromPeriodId/:toPeriodId', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    let sourceEntries = await db('weekly_entries').where('period_id', req.params.fromPeriodId);
    if ((req.user.role === 'coordinator' || req.user.role === 'supervisor') && req.user.campus_id) {
      const assignments = await db('teaching_assignments')
        .join('cohorts', 'teaching_assignments.cohort_id', 'cohorts.id')
        .where('cohorts.campus_id', req.user.campus_id)
        .select('teaching_assignments.id');
      const assignIds = assignments.map(a => a.id);
      sourceEntries = sourceEntries.filter(e => assignIds.includes(e.assignment_id));
    }
    const toPeriod = Number(req.params.toPeriodId);
    let copied = 0;
    for (const entry of sourceEntries) {
      const cohort = await getCohortForAssignment(entry.assignment_id);
      if (!scopeOk(req, cohort)) continue;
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

router.delete('/:id', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    const current = await db('weekly_entries').where('id', req.params.id).first();
    if (current) {
      const cohort = await getCohortForAssignment(current.assignment_id);
      if (!scopeOk(req, cohort)) {
        return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع أو الكلية' });
      }
    }
    await db('weekly_entries').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

module.exports = router;