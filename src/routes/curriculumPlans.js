const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authorize } = require('../middleware/auth');
const { readCollegeId } = require('../middleware/campusScope');

router.get('/', async (req, res, next) => {
  try {
    const { department_id, level_id } = req.query;
    const collegeId = readCollegeId(req);
    let query = db('curriculum_plans')
      .join('departments', 'curriculum_plans.department_id', 'departments.id')
      .join('levels', 'curriculum_plans.level_id', 'levels.id')
      .select('curriculum_plans.*', 'departments.name_ar as dept_name_ar', 'departments.code as dept_code', 'levels.level_number', 'levels.code as level_code');
    if (department_id) query = query.where('curriculum_plans.department_id', department_id);
    if (level_id) query = query.where('curriculum_plans.level_id', level_id);
    if (collegeId) query = query.where('departments.college_id', collegeId);
    const rows = await query;
    res.json(rows);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const row = await db('curriculum_plans').where('id', req.params.id).first();
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  } catch (e) { next(e); }
});

router.get('/:id/courses', async (req, res, next) => {
  try {
    const rows = await db('plan_courses')
      .join('courses', 'plan_courses.course_id', 'courses.id')
      .where('plan_courses.plan_id', req.params.id)
      .select('plan_courses.*', 'courses.name_ar', 'courses.name_en', 'courses.code', 'courses.has_lab', 'courses.theory_hours', 'courses.lab_hours');
    res.json(rows);
  } catch (e) { next(e); }
});

router.post('/', authorize('admin'), async (req, res, next) => {
  try {
    const [id] = await db('curriculum_plans').insert(req.body);
    res.json({ id, ...req.body });
  } catch (e) { next(e); }
});

router.put('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('curriculum_plans').where('id', req.params.id).update(req.body);
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (e) { next(e); }
});

router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('curriculum_plans').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

router.get('/:id/available-courses', async (req, res, next) => {
  try {
    const rows = await db('courses')
      .leftJoin('plan_courses', function() {
        this.on('courses.id', '=', 'plan_courses.course_id')
            .andOn('plan_courses.plan_id', '=', db.raw('?', [req.params.id]));
      })
      .whereNull('plan_courses.id')
      .select('courses.*')
      .orderBy('courses.code');
    res.json(rows);
  } catch (e) { next(e); }
});

router.post('/:id/courses', authorize('admin'), async (req, res, next) => {
  try {
    const existing = await db('plan_courses').where({ plan_id: req.params.id, course_id: req.body.course_id }).first();
    if (existing) return res.status(409).json({ error: 'Course already in this plan' });
    const [pcId] = await db('plan_courses').insert({ plan_id: req.params.id, ...req.body });

    // Sync new course into schedules of all cohorts following this plan
    const cohorts = await db('cohorts').where('plan_id', req.params.id);
    for (const cohort of cohorts) {
      const schedExists = await db('cohort_course_schedules')
        .where({ cohort_id: cohort.id, course_id: req.body.course_id }).first();
      if (!schedExists) {
        const last = await db('cohort_course_schedules')
          .where('cohort_id', cohort.id)
          .orderBy('order_index', 'desc')
          .first();
        const nextOrder = last ? last.order_index + 1 : 1;
        await db('cohort_course_schedules').insert({
          cohort_id: cohort.id,
          course_id: req.body.course_id,
          order_index: nextOrder
        });
      }
    }

    res.json({ id: pcId, plan_id: Number(req.params.id), ...req.body });
  } catch (e) { next(e); }
});

router.delete('/:id/courses/:pcId', authorize('admin'), async (req, res, next) => {
  try {
    const pc = await db('plan_courses').where('id', req.params.pcId).first();
    if (pc) {
      // Reflect the removal across all cohorts following this plan
      const cohorts = await db('cohorts').where('plan_id', pc.plan_id);
      for (const cohort of cohorts) {
        // Remove from cohort course list so schedules and reports stay in sync with the plan
        await db('cohort_course_schedules')
          .where({ cohort_id: cohort.id, course_id: pc.course_id }).del();

        // Remove weekly lecture schedule cells tied to this course
        const assignments = await db('teaching_assignments')
          .where({ cohort_id: cohort.id, course_id: pc.course_id });
        const ids = assignments.map(a => a.id);
        if (ids.length > 0) {
          await db('lecture_schedules').whereIn('assignment_id', ids).del();
        }
      }
    }
    await db('plan_courses').where('id', req.params.pcId).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

module.exports = router;
