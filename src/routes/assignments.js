const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authorize } = require('../middleware/auth');
const { readCampusId, readCollegeId, assertCampusAllowed, assertCollegeAllowed } = require('../middleware/campusScope');

router.get('/', async (req, res, next) => {
  try {
    const { cohort_id, in_plan, course_type } = req.query;
    const campusId = readCampusId(req);
    const collegeId = readCollegeId(req);
    let query = db('teaching_assignments')
      .join('cohorts', 'teaching_assignments.cohort_id', 'cohorts.id')
      .join('curriculum_plans', 'cohorts.plan_id', 'curriculum_plans.id')
      .join('departments', 'curriculum_plans.department_id', 'departments.id')
      .join('levels', 'curriculum_plans.level_id', 'levels.id')
      .leftJoin('campuses', 'cohorts.campus_id', 'campuses.id')
      .join('courses', 'teaching_assignments.course_id', 'courses.id')
      .select('teaching_assignments.*', 'cohorts.name as cohort_name', 'cohorts.campus_id', 'campuses.name_ar as campus_name', 'courses.name_ar as course_name_ar', 'courses.name_en as course_name_en', 'courses.code as course_code', 'courses.has_lab', 'departments.name_ar as dept_name_ar', 'departments.code as dept_code', 'levels.level_number', 'levels.code as level_code');
    if (cohort_id) query = query.where('teaching_assignments.cohort_id', cohort_id);
    if (collegeId) query = query.where('departments.college_id', collegeId);
    if (campusId) query = query.where('cohorts.campus_id', campusId);
    // Restrict to courses present in the cohort's curriculum plan
    if (in_plan === '1' && cohort_id) {
      query = query
        .join('curriculum_plans', 'cohorts.plan_id', 'curriculum_plans.id')
        .join('plan_courses', function() {
          this.on('plan_courses.plan_id', 'curriculum_plans.id')
              .andOn('plan_courses.course_id', 'teaching_assignments.course_id');
        });
      // Optional filter by course type (e.g. course_type=lab,both)
      if (course_type) {
        const types = String(course_type).split(',').map(s => s.trim()).filter(Boolean);
        if (types.length) query = query.whereIn('plan_courses.course_type', types);
      }
    }
    const rows = await query;

    // Enrich with instructors and TAs
    for (const row of rows) {
      const instructors = await db('assignment_instructors')
        .join('instructors', 'assignment_instructors.instructor_id', 'instructors.id')
        .where('assignment_instructors.assignment_id', row.id)
        .select('instructors.*');
      row.instructors = instructors;

      const tas = await db('assignment_tas')
        .join('teaching_assistants', 'assignment_tas.ta_id', 'teaching_assistants.id')
        .where('assignment_tas.assignment_id', row.id)
        .select('teaching_assistants.*');
      row.tas = tas;
    }
    res.json(rows);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const row = await db('teaching_assignments').where('id', req.params.id).first();
    if (!row) return res.status(404).json({ error: 'Not found' });
    const instructors = await db('assignment_instructors')
      .join('instructors', 'assignment_instructors.instructor_id', 'instructors.id')
      .where('assignment_instructors.assignment_id', row.id)
      .select('instructors.*');
    row.instructors = instructors;
    const tas = await db('assignment_tas')
      .join('teaching_assistants', 'assignment_tas.ta_id', 'teaching_assistants.id')
      .where('assignment_tas.assignment_id', row.id)
      .select('teaching_assistants.*');
    row.tas = tas;
    res.json(row);
  } catch (e) { next(e); }
});

router.post('/', authorize('admin', 'coordinator', 'dean'), async (req, res, next) => {
  try {
    const { instructor_ids, ta_ids, ...assignmentData } = req.body;
    const cohort = await db('cohorts')
      .join('curriculum_plans', 'cohorts.plan_id', 'curriculum_plans.id')
      .join('departments', 'curriculum_plans.department_id', 'departments.id')
      .where('cohorts.id', assignmentData.cohort_id)
      .select('cohorts.*', 'departments.college_id')
      .first();
    if (!cohort) return res.status(400).json({ error: 'الدفعة غير موجودة' });
    if (!assertCampusAllowed(req, cohort.campus_id)) {
      return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع' });
    }
    if (!assertCollegeAllowed(req, cohort.college_id)) {
      return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذه الدفعة' });
    }
    const existing = await db('teaching_assignments')
      .where({ cohort_id: assignmentData.cohort_id, course_id: assignmentData.course_id }).first();
    if (existing) return res.status(409).json({ error: 'Assignment already exists for this cohort/course' });
    const [id] = await db('teaching_assignments').insert(assignmentData);
    if (instructor_ids && instructor_ids.length) {
      const aiRows = instructor_ids.map(iid => ({ assignment_id: id, instructor_id: iid }));
      await db('assignment_instructors').insert(aiRows);
    }
    if (ta_ids && ta_ids.length) {
      const atRows = ta_ids.map(tid => ({ assignment_id: id, ta_id: tid }));
      await db('assignment_tas').insert(atRows);
    }
    res.json({ id, ...assignmentData });
  } catch (e) { next(e); }
});

router.put('/:id', authorize('admin', 'coordinator', 'dean'), async (req, res, next) => {
  try {
    const { instructor_ids, ta_ids, ...assignmentData } = req.body;
    const existing = await db('teaching_assignments').where('id', req.params.id).first();
    if (existing) {
      const cohort = await db('cohorts')
        .join('curriculum_plans', 'cohorts.plan_id', 'curriculum_plans.id')
        .join('departments', 'curriculum_plans.department_id', 'departments.id')
        .where('cohorts.id', existing.cohort_id)
        .select('cohorts.*', 'departments.college_id')
        .first();
      if (!assertCampusAllowed(req, cohort && cohort.campus_id)) {
        return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع' });
      }
      if (!assertCollegeAllowed(req, cohort && cohort.college_id)) {
        return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذه الدفعة' });
      }
    }
    if (assignmentData.cohort_id) {
      const newCohort = await db('cohorts')
        .join('curriculum_plans', 'cohorts.plan_id', 'curriculum_plans.id')
        .join('departments', 'curriculum_plans.department_id', 'departments.id')
        .where('cohorts.id', assignmentData.cohort_id)
        .select('cohorts.*', 'departments.college_id')
        .first();
      if (!assertCampusAllowed(req, newCohort && newCohort.campus_id)) {
        return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع' });
      }
      if (!assertCollegeAllowed(req, newCohort && newCohort.college_id)) {
        return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذه الدفعة' });
      }
    }
    await db('teaching_assignments').where('id', req.params.id).update(assignmentData);
    if (instructor_ids !== undefined) {
      await db('assignment_instructors').where('assignment_id', req.params.id).del();
      if (instructor_ids.length) {
        const aiRows = instructor_ids.map(iid => ({ assignment_id: Number(req.params.id), instructor_id: iid }));
        await db('assignment_instructors').insert(aiRows);
      }
    }
    if (ta_ids !== undefined) {
      await db('assignment_tas').where('assignment_id', req.params.id).del();
      if (ta_ids.length) {
        const atRows = ta_ids.map(tid => ({ assignment_id: Number(req.params.id), ta_id: tid }));
        await db('assignment_tas').insert(atRows);
      }
    }
    res.json({ id: Number(req.params.id), ...assignmentData });
  } catch (e) { next(e); }
});

router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    const existing = await db('teaching_assignments').where('id', req.params.id).first();
    if (existing) {
      const cohort = await db('cohorts').where('id', existing.cohort_id).first();
      if (!assertCampusAllowed(req, cohort && cohort.campus_id)) {
        return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع' });
      }
    }
    await db('teaching_assignments').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

module.exports = router;
