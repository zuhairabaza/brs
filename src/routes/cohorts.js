const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authorize } = require('../middleware/auth');
const { readCampusId, writeCampusId, assertCampusAllowed, readCollegeId, assertCollegeAllowed } = require('../middleware/campusScope');

router.get('/', async (req, res, next) => {
  try {
    const { plan_id } = req.query;
    const campusId = readCampusId(req);
    const collegeId = readCollegeId(req);
    let query = db('cohorts')
      .join('curriculum_plans', 'cohorts.plan_id', 'curriculum_plans.id')
      .join('departments', 'curriculum_plans.department_id', 'departments.id')
      .join('levels', 'curriculum_plans.level_id', 'levels.id')
      .leftJoin('campuses', 'cohorts.campus_id', 'campuses.id')
      .select('cohorts.*', 'departments.name_ar as dept_name_ar', 'departments.code as dept_code', 'levels.level_number', 'levels.code as level_code', 'campuses.name_ar as campus_name', 'campuses.code as campus_code');
    if (plan_id) query = query.where('cohorts.plan_id', plan_id);
    if (collegeId) query = query.where('departments.college_id', collegeId);
    if (campusId) query = query.where('cohorts.campus_id', campusId);
    const rows = await query.orderBy('cohorts.campus_id').orderBy('cohorts.name');
    res.json(rows);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const row = await db('cohorts')
      .join('curriculum_plans', 'cohorts.plan_id', 'curriculum_plans.id')
      .join('departments', 'curriculum_plans.department_id', 'departments.id')
      .where('cohorts.id', req.params.id)
      .select('cohorts.*', 'departments.college_id')
      .first();
    if (!row) return res.status(404).json({ error: 'Not found' });
    if (!assertCampusAllowed(req, row.campus_id)) {
      return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذه الدفعة' });
    }
    if (!assertCollegeAllowed(req, row.college_id)) {
      return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذه الدفعة' });
    }
    delete row.college_id;
    res.json(row);
  } catch (e) { next(e); }
});

router.get('/:id/schedule', async (req, res, next) => {
  try {
    const rows = await db('cohort_course_schedules')
      .join('courses', 'cohort_course_schedules.course_id', 'courses.id')
      .where('cohort_course_schedules.cohort_id', req.params.id)
      .orderBy('cohort_course_schedules.order_index');
    res.json(rows);
  } catch (e) { next(e); }
});

router.post('/', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    const campus_id = writeCampusId(req);
    if (req.body.plan_id) {
      const plan = await db('curriculum_plans')
        .join('departments', 'curriculum_plans.department_id', 'departments.id')
        .where('curriculum_plans.id', req.body.plan_id)
        .select('departments.college_id')
        .first();
      if (!assertCollegeAllowed(req, plan && plan.college_id)) {
        return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذه الخطة' });
      }
    }
    const [id] = await db('cohorts').insert({ ...req.body, campus_id });
    // Auto-populate schedule from curriculum plan
    const planCourses = await db('plan_courses').where('plan_id', req.body.plan_id);
    if (planCourses.length > 0) {
      const schedule = planCourses.map((pc, i) => ({
        cohort_id: id,
        course_id: pc.course_id,
        order_index: i + 1
      }));
      await db('cohort_course_schedules').insert(schedule);
    }
    res.json({ id, ...req.body, campus_id });
  } catch (e) { next(e); }
});

router.put('/:id', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    const current = await db('cohorts').where('id', req.params.id).first();
    if (current) {
      const plan = await db('curriculum_plans')
        .join('departments', 'curriculum_plans.department_id', 'departments.id')
        .where('curriculum_plans.id', current.plan_id)
        .select('departments.college_id')
        .first();
      if (!assertCollegeAllowed(req, plan && plan.college_id)) {
        return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذه الدفعة' });
      }
    }
    if (req.body.campus_id && !assertCampusAllowed(req, req.body.campus_id)) {
      return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع' });
    }
    await db('cohorts').where('id', req.params.id).update(req.body);
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (e) { next(e); }
});

router.put('/:id/schedule', authorize('admin', 'coordinator', 'supervisor'), async (req, res, next) => {
  try {
    const { orders } = req.body; // [{ course_id, order_index }]
    for (const item of orders) {
      await db('cohort_course_schedules')
        .where({ cohort_id: req.params.id, course_id: item.course_id })
        .update({ order_index: item.order_index });
    }
    const rows = await db('cohort_course_schedules')
      .where('cohort_id', req.params.id)
      .orderBy('order_index');
    res.json(rows);
  } catch (e) { next(e); }
});

router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('cohorts').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

module.exports = router;