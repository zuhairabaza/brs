const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authorize } = require('../middleware/auth');
const { readCampusId, readCollegeId, assertCampusAllowed, assertCollegeAllowed } = require('../middleware/campusScope');
const reportService = require('../services/reportService');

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
    const { date, date_from, date_to, cohort_id, assignment_id, college_id, dept_id, level_id, semester, academic_year } = req.query;
    const campusId = readCampusId(req);
    const collegeId = readCollegeId(req);
    let query = db('instructor_attendance')
      .join('teaching_assignments', 'instructor_attendance.assignment_id', 'teaching_assignments.id')
      .join('courses', 'teaching_assignments.course_id', 'courses.id')
      .join('cohorts', 'teaching_assignments.cohort_id', 'cohorts.id')
      .join('campuses', 'cohorts.campus_id', 'campuses.id')
      .join('curriculum_plans', 'cohorts.plan_id', 'curriculum_plans.id')
      .join('departments', 'curriculum_plans.department_id', 'departments.id')
      .join('colleges', 'departments.college_id', 'colleges.id')
      .join('levels', 'curriculum_plans.level_id', 'levels.id')
      .select(
        'instructor_attendance.*',
        'courses.name_ar as course_name_ar',
        'courses.name_en as course_name_en',
        'courses.code as course_code',
        'cohorts.name as cohort_name',
        'cohorts.academic_year as cohort_academic_year',
        'cohorts.semester as cohort_semester',
        'cohorts.campus_id',
        'campuses.name_ar as campus_name',
        'teaching_assignments.cohort_id',
        'teaching_assignments.teaching_mode',
        'departments.name_ar as dept_name_ar',
        'departments.code as dept_code',
        'colleges.name_ar as college_name_ar',
        'colleges.code as college_code',
        'levels.level_number',
        'levels.code as level_code'
      );

    if (date) query = query.where('instructor_attendance.date', date);
    if (date_from) query = query.where('instructor_attendance.date', '>=', date_from);
    if (date_to) query = query.where('instructor_attendance.date', '<=', date_to);
    if (cohort_id) query = query.where('teaching_assignments.cohort_id', cohort_id);
    if (assignment_id) query = query.where('instructor_attendance.assignment_id', assignment_id);
    if (college_id) query = query.where('colleges.id', college_id);
    if (dept_id) query = query.where('departments.id', dept_id);
    if (level_id) query = query.where('levels.id', level_id);
    if (semester) query = query.where('cohorts.semester', semester);
    if (academic_year) query = query.where('cohorts.academic_year', academic_year);
    if (campusId) query = query.where('cohorts.campus_id', campusId);

    // College scope: coordinators and deans only see data of their own college
    if (collegeId) query = query.where('colleges.id', collegeId);

    const rows = await query.orderBy('instructor_attendance.date', 'desc').orderBy('cohorts.name', 'asc');

    for (const row of rows) {
      const instructors = await db('assignment_instructors')
        .join('instructors', 'assignment_instructors.instructor_id', 'instructors.id')
        .where('assignment_instructors.assignment_id', row.assignment_id)
        .select('instructors.*');
      row.instructors = instructors;
    }
    res.json(rows);
  } catch (e) { next(e); }
});

// Current week info computed from the academic calendar
router.get('/current-week', async (req, res, next) => {
  try {
    const today = new Date();
    const todayISO = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    const term = await db('academic_terms')
      .where('start_date', '<=', todayISO)
      .where('end_date', '>=', todayISO)
      .orderBy('start_date')
      .first();
    if (!term) return res.json({ found: false });
    const weeks = reportService.computeTermWeeks(term.start_date, term.end_date);
    const week = weeks.find(w => todayISO >= w.date_from && todayISO <= w.date_to) || null;
    res.json({
      found: !!week,
      term: { id: term.id, name_ar: term.name_ar },
      week
    });
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const row = await db('instructor_attendance').where('id', req.params.id).first();
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  } catch (e) { next(e); }
});

router.get('/by-date/:date', async (req, res, next) => {
  try {
    const rows = await db('instructor_attendance')
      .join('teaching_assignments', 'instructor_attendance.assignment_id', 'teaching_assignments.id')
      .join('courses', 'teaching_assignments.course_id', 'courses.id')
      .join('cohorts', 'teaching_assignments.cohort_id', 'cohorts.id')
      .where('instructor_attendance.date', req.params.date)
      .select(
        'instructor_attendance.*',
        'courses.name_en as course_name_en',
        'courses.code as course_code',
        'cohorts.name as cohort_name',
        'teaching_assignments.cohort_id'
      );
    for (const row of rows) {
      const instructors = await db('assignment_instructors')
        .join('instructors', 'assignment_instructors.instructor_id', 'instructors.id')
        .where('assignment_instructors.assignment_id', row.assignment_id)
        .select('instructors.*');
      row.instructors = instructors;
    }
    res.json(rows);
  } catch (e) { next(e); }
});

router.post('/', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    const { assignment_id, date, status, lectures_delivered, notes, has_midterm, has_quiz, has_seminar, has_test } = req.body;
    if (!assignment_id || !date) {
      return res.status(400).json({ error: 'assignment_id and date are required' });
    }
    const cohort = await getCohortForAssignment(assignment_id);
    if (!scopeOk(req, cohort)) {
      return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع أو الكلية' });
    }
    const data = {
      assignment_id,
      date,
      status: status || 'present',
      lectures_delivered: lectures_delivered || 0,
      notes: notes || '',
      has_midterm: has_midterm || false,
      has_quiz: has_quiz || false,
      has_seminar: has_seminar || false,
      has_test: has_test || false,
      recorded_by: req.user?.id
    };
    const existing = await db('instructor_attendance')
      .where({ assignment_id: data.assignment_id, date: data.date }).first();
    if (existing) {
      await db('instructor_attendance').where('id', existing.id).update(data);
      return res.json({ id: existing.id, ...data, updated: true });
    }
    const [id] = await db('instructor_attendance').insert(data);
    res.json({ id, ...data });
  } catch (e) { next(e); }
});

router.post('/bulk', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    const { records, date } = req.body;
    const userId = req.user?.id;
    let saved = 0;
    for (const rec of records) {
      const cohort = await getCohortForAssignment(rec.assignment_id);
      if (!scopeOk(req, cohort)) continue;
      const existing = await db('instructor_attendance')
        .where({ assignment_id: rec.assignment_id, date }).first();
      if (existing) {
        await db('instructor_attendance').where('id', existing.id).update({
          status: rec.status,
          lectures_delivered: rec.lectures_delivered || 0,
          notes: rec.notes || '',
          has_midterm: rec.has_midterm || false,
          has_quiz: rec.has_quiz || false,
          has_seminar: rec.has_seminar || false,
          has_test: rec.has_test || false,
          recorded_by: userId
        });
      } else {
        await db('instructor_attendance').insert({
          assignment_id: rec.assignment_id,
          date,
          status: rec.status,
          lectures_delivered: rec.lectures_delivered || 0,
          notes: rec.notes || '',
          has_midterm: rec.has_midterm || false,
          has_quiz: rec.has_quiz || false,
          has_seminar: rec.has_seminar || false,
          has_test: rec.has_test || false,
          recorded_by: userId
        });
      }
      saved++;
    }
    res.json({ saved });
  } catch (e) { next(e); }
});

router.put('/:id', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    const current = await db('instructor_attendance').where('id', req.params.id).first();
    if (current) {
      const cohort = await getCohortForAssignment(current.assignment_id);
      if (!scopeOk(req, cohort)) {
        return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع أو الكلية' });
      }
    }
    const { status, lectures_delivered, notes, date, has_midterm, has_quiz, has_seminar, has_test } = req.body;
    const updateData = {};
    if (status !== undefined) updateData.status = status;
    if (lectures_delivered !== undefined) updateData.lectures_delivered = lectures_delivered;
    if (notes !== undefined) updateData.notes = notes;
    if (date !== undefined) updateData.date = date;
    if (has_midterm !== undefined) updateData.has_midterm = has_midterm;
    if (has_quiz !== undefined) updateData.has_quiz = has_quiz;
    if (has_seminar !== undefined) updateData.has_seminar = has_seminar;
    if (has_test !== undefined) updateData.has_test = has_test;
    updateData.recorded_by = req.user?.id;
    await db('instructor_attendance').where('id', req.params.id).update(updateData);
    const updated = await db('instructor_attendance').where('id', req.params.id).first();
    res.json(updated);
  } catch (e) { next(e); }
});

router.delete('/:id', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    const row = await db('instructor_attendance').where('id', req.params.id).first();
    if (!row) return res.status(404).json({ error: 'Not found' });
    const cohort = await getCohortForAssignment(row.assignment_id);
    if (!scopeOk(req, cohort)) {
      return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع أو الكلية' });
    }
    await db('instructor_attendance').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

router.delete('/bulk/:ids', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    let ids = req.params.ids.split(',').map(Number);
    if ((req.user.role === 'coordinator' || req.user.role === 'supervisor') && req.user.campus_id) {
      const scopedRows = await db('instructor_attendance')
        .join('teaching_assignments', 'instructor_attendance.assignment_id', 'teaching_assignments.id')
        .join('cohorts', 'teaching_assignments.cohort_id', 'cohorts.id')
        .whereIn('instructor_attendance.id', ids)
        .where('cohorts.campus_id', req.user.campus_id)
        .select('instructor_attendance.id');
      ids = scopedRows.map(r => r.id);
    }
    const deleted = await db('instructor_attendance').whereIn('id', ids).del();
    res.json({ deleted });
  } catch (e) { next(e); }
});

module.exports = router;
