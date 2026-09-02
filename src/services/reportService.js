const db = require('../config/database');

const DAY_NAMES_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const STATUS_LABELS_AR = { present: 'حاضر', absent: 'غائب', late: 'متأخر', excused: 'بعذر' };

function toISODate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function asDate(v) {
  return v instanceof Date ? v : new Date(v);
}

class ReportService {
  async generateWeeklyReport({ college_id, dept_id, level_id, cohort_id, term_id, week_number, campus_id }) {
    const termInfo = await this.getTermWeeks(term_id);
    const weeks = termInfo.weeks;
    const week = weeks.find(w => w.week_number === Number(week_number));
    if (!week) throw new Error('Week not found in this term');

    let collegesQuery = db('colleges')
      .join('universities', 'colleges.university_id', 'universities.id')
      .select('colleges.*', 'universities.name_ar as uni_name_ar', 'universities.logo_path');
    if (college_id) collegesQuery = collegesQuery.where('colleges.id', college_id);
    const colleges = await collegesQuery;

    const baseFilters = await this.resolveFilterNames({ college_id, dept_id, level_id, cohort_id, campus_id });

    const report = {
      university: {
        name_ar: colleges[0]?.uni_name_ar || 'جامعة البيان',
        logo_path: colleges[0]?.logo_path || '/img/university-logo.png'
      },
      period: {
        week_number: week.week_number,
        date_from: week.date_from,
        date_to: week.date_to
      },
      term: {
        id: termInfo.term.id,
        name_ar: termInfo.term.name_ar,
        year_name_ar: termInfo.term.year_name_ar,
        start_date: termInfo.term.start_date,
        end_date: termInfo.term.end_date,
        total_weeks: termInfo.total_weeks
      },
      filters: {
        ...baseFilters,
        year_name: termInfo.term.year_name_ar,
        term_name: termInfo.term.name_ar,
        any: true
      },
      colleges: []
    };

    for (const college of colleges) {
      let deptsQuery = db('departments').where('college_id', college.id);
      if (dept_id) deptsQuery = deptsQuery.where('departments.id', dept_id);
      const departments = await deptsQuery;
      const collegeData = {
        id: college.id,
        name_ar: college.name_ar,
        departments: []
      };

      for (const dept of departments) {
        let plansQuery = db('curriculum_plans').where({ department_id: dept.id });
        if (level_id) plansQuery = plansQuery.where('curriculum_plans.level_id', level_id);
        const plans = await plansQuery;
        const deptData = {
          id: dept.id,
          name_ar: dept.name_ar,
          code: dept.code,
          cohorts: []
        };

        for (const plan of plans) {
          let cohortsQuery = db('cohorts').where('plan_id', plan.id);
          if (cohort_id) cohortsQuery = cohortsQuery.where('cohorts.id', cohort_id);
          if (campus_id) cohortsQuery = cohortsQuery.where('cohorts.campus_id', campus_id);
          const cohorts = await cohortsQuery;
          for (const cohort of cohorts) {
            const cohortData = await this.buildCohortReport(cohort, week.date_from, week.date_to, termInfo.total_weeks);
            deptData.cohorts.push(cohortData);
          }
        }

        if (deptData.cohorts.length > 0) {
          collegeData.departments.push(deptData);
        }
      }

      if (collegeData.departments.length > 0) {
        report.colleges.push(collegeData);
      }
    }

    report.labsSummary = await this.buildLabsSummary(week.date_from, week.date_to, report);
    return report;
  }

  async buildCohortReport(cohort, weekFrom, weekTo, totalWeeks) {
    const schedule = await db('cohort_course_schedules')
      .join('courses', 'cohort_course_schedules.course_id', 'courses.id')
      .where('cohort_course_schedules.cohort_id', cohort.id)
      .orderBy('cohort_course_schedules.order_index');

    const cohortData = {
      id: cohort.id,
      name: cohort.name,
      courses: []
    };

    for (const sched of schedule) {
      const assignment = await db('teaching_assignments')
        .where({ cohort_id: cohort.id, course_id: sched.course_id })
        .first();

      if (!assignment) continue;

      // Get instructors
      const instructors = await db('assignment_instructors')
        .join('instructors', 'assignment_instructors.instructor_id', 'instructors.id')
        .where('assignment_instructors.assignment_id', assignment.id)
        .select('instructors.*');

      // Get TAs
      const tas = await db('assignment_tas')
        .join('teaching_assistants', 'assignment_tas.ta_id', 'teaching_assistants.id')
        .where('assignment_tas.assignment_id', assignment.id)
        .select('teaching_assistants.*');

      // Calculate cumulative lectures and labs up to the end of the selected week
      const cumulative = await db('weekly_entries')
        .join('weekly_report_periods', 'weekly_entries.period_id', 'weekly_report_periods.id')
        .where('weekly_entries.assignment_id', assignment.id)
        .where('weekly_report_periods.date_from', '<=', weekTo)
        .select(
          db.raw('COALESCE(SUM(weekly_entries.lectures_count), 0) as total_lectures'),
          db.raw('COALESCE(SUM(weekly_entries.labs_count), 0) as total_labs')
        )
        .first();

      // Lectures actually taught for this course, cumulative up to the end of
      // the selected week, counted from attendance records with status = 'present'
      const taught = await db('instructor_attendance')
        .where('assignment_id', assignment.id)
        .where('status', 'present')
        .where('date', '<=', weekTo)
        .count('* as present_lectures')
        .first();

      // Labs actually conducted for this course, cumulative up to the end of
      // the selected week, verified from TA attendance (ta_attendance) with
      // status = 'present' — same methodology as present_lectures above
      const taLabs = sched.has_lab ? await this.countTaPresentLabs(assignment.id, weekTo) : 0;

      // Get current week activities (period overlapping the selected week dates)
      const currentWeek = await db('weekly_entries')
        .join('weekly_report_periods', 'weekly_entries.period_id', 'weekly_report_periods.id')
        .where('weekly_entries.assignment_id', assignment.id)
        .where('weekly_report_periods.date_from', '<=', weekTo)
        .where('weekly_report_periods.date_to', '>=', weekFrom)
        .first();

      // Cumulative activity counts up to the end of the selected week
      const activities = await db('instructor_attendance')
        .where('assignment_id', assignment.id)
        .where('date', '<=', weekTo)
        .select(
          db.raw('COALESCE(SUM(CASE WHEN has_midterm THEN 1 ELSE 0 END), 0) as total_midterm'),
          db.raw('COALESCE(SUM(CASE WHEN has_quiz THEN 1 ELSE 0 END), 0) as total_quiz'),
          db.raw('COALESCE(SUM(CASE WHEN has_seminar THEN 1 ELSE 0 END), 0) as total_seminar'),
          db.raw('COALESCE(SUM(CASE WHEN has_test THEN 1 ELSE 0 END), 0) as total_test')
        )
        .first();

      // Determine instructor display
      let instructorDisplay = '';
      if (assignment.teaching_mode === 'platform') {
        instructorDisplay = 'منصة';
      } else if (assignment.teaching_mode === 'online') {
        instructorDisplay = 'أونلاين';
      } else if (instructors.length > 0) {
        instructorDisplay = instructors.map(i => `${i.title}${i.first_name} ${i.last_name}`).join(' + ');
      }

      let taDisplay = tas.length > 0
        ? tas.map(t => `${t.first_name} ${t.last_name}`).join(', ')
        : '';

      cohortData.courses.push({
        course_name_en: sched.name_en,
        course_code: sched.code,
        instructor: instructorDisplay,
        ta: taDisplay,
        total_lectures: cumulative?.total_lectures || 0,
        total_lectures_all: totalWeeks || 0,
        present_lectures: Number(taught?.present_lectures) || 0,
        total_labs: cumulative?.total_labs || 0,
        total_labs_all: sched.has_lab ? (totalWeeks || 0) : 0,
        present_labs: sched.has_lab ? taLabs : 0,
        total_midterm: Number(activities?.total_midterm) || 0,
        total_quiz: Number(activities?.total_quiz) || 0,
        total_seminar: Number(activities?.total_seminar) || 0,
        total_test: Number(activities?.total_test) || 0,
        has_lab: sched.has_lab,
        teaching_mode: assignment.teaching_mode
      });
    }

    return cohortData;
  }

  async countTaPresentLabs(assignmentId, weekTo) {
    const row = await db('ta_attendance')
      .where('assignment_id', assignmentId)
      .where('status', 'present')
      .where('date', '<=', weekTo)
      .count('* as present_labs')
      .first();
    return Number(row?.present_labs) || 0;
  }

  async buildLabsSummary(weekFrom, weekTo, report) {
    const labsData = [];

    for (const college of report.colleges) {
      for (const dept of college.departments) {
        for (const cohort of dept.cohorts) {
          for (const course of cohort.courses) {
            if (!course.has_lab) continue;

            const assignment = await db('teaching_assignments')
              .where({ cohort_id: cohort.id, course_id: await this.getCourseId(course.course_code) })
              .first();
            if (!assignment) continue;

            const currentWeek = await db('weekly_entries')
              .join('weekly_report_periods', 'weekly_entries.period_id', 'weekly_report_periods.id')
              .where('weekly_entries.assignment_id', assignment.id)
              .where('weekly_report_periods.date_from', '<=', weekTo)
              .where('weekly_report_periods.date_to', '>=', weekFrom)
              .first();

            const tas = await db('assignment_tas')
              .join('teaching_assistants', 'assignment_tas.ta_id', 'teaching_assistants.id')
              .where('assignment_tas.assignment_id', assignment.id)
              .select('teaching_assistants.*');

            labsData.push({
              dept_name_ar: dept.name_ar,
              cohort_name: cohort.name,
              course_name_en: course.course_name_en,
              instructor: course.instructor,
              ta: tas.map(t => `${t.first_name} ${t.last_name}`).join(', ') || '',
              total_labs: course.present_labs || 0,
              notes: currentWeek?.notes || ''
            });
          }
        }
      }
    }

    return labsData;
  }

  async getCourseId(code) {
    const course = await db('courses').where('code', code).first();
    return course ? course.id : null;
  }

  // ===== Weekly Attendance Report (weeks derived from academic calendar) =====

  computeTermWeeks(startDate, endDate) {
    const start = asDate(startDate);
    const end = asDate(endDate);
    if (isNaN(start) || isNaN(end) || start > end) return [];
    const weeks = [];
    let ws = new Date(start);
    let weekNum = 1;
    while (ws <= end) {
      const we = new Date(ws);
      we.setDate(we.getDate() + 6);
      if (we > end) we.setTime(end.getTime());
      weeks.push({
        week_number: weekNum,
        date_from: toISODate(ws),
        date_to: toISODate(we)
      });
      ws = new Date(we);
      ws.setDate(ws.getDate() + 1);
      weekNum++;
    }
    return weeks;
  }

  async getTermWeeks(termId) {
    const term = await db('academic_terms')
      .join('academic_years', 'academic_terms.academic_year_id', 'academic_years.id')
      .where('academic_terms.id', termId)
      .select('academic_terms.*', 'academic_years.name_ar as year_name_ar')
      .first();
    if (!term) throw new Error('Term not found');
    const weeks = this.computeTermWeeks(term.start_date, term.end_date);
    return {
      term: {
        id: term.id,
        name_ar: term.name_ar,
        year_name_ar: term.year_name_ar,
        start_date: toISODate(asDate(term.start_date)),
        end_date: toISODate(asDate(term.end_date))
      },
      total_weeks: weeks.length,
      weeks
    };
  }

  async generateAttendanceWeeklyReport({ college_id, dept_id, level_id, cohort_id, term_id, week_number, campus_id }) {
    const termInfo = await this.getTermWeeks(term_id);
    const weeks = termInfo.weeks;
    const week = weeks.find(w => w.week_number === Number(week_number));
    if (!week) throw new Error('Week not found in this term');

    const uniRow = await db('colleges')
      .join('universities', 'colleges.university_id', 'universities.id')
      .select('universities.name_ar as uni_name_ar', 'universities.logo_path')
      .first();

    let cohortsQuery = db('cohorts')
      .join('curriculum_plans', 'cohorts.plan_id', 'curriculum_plans.id')
      .join('departments', 'curriculum_plans.department_id', 'departments.id')
      .join('levels', 'curriculum_plans.level_id', 'levels.id')
      .select(
        'cohorts.id', 'cohorts.name',
        'departments.name_ar as dept_name_ar', 'departments.code as dept_code',
        'levels.level_number'
      )
      .orderBy('departments.code')
      .orderBy('levels.level_number')
      .orderBy('cohorts.name');
    if (college_id) cohortsQuery = cohortsQuery.where('departments.college_id', college_id);
    if (dept_id) cohortsQuery = cohortsQuery.where('curriculum_plans.department_id', dept_id);
    if (level_id) cohortsQuery = cohortsQuery.where('curriculum_plans.level_id', level_id);
    if (cohort_id) cohortsQuery = cohortsQuery.where('cohorts.id', cohort_id);
    if (campus_id) cohortsQuery = cohortsQuery.where('cohorts.campus_id', campus_id);
    const cohorts = await cohortsQuery;

    const report = {
      university: {
        name_ar: uniRow?.uni_name_ar || 'جامعة البيان',
        logo_path: uniRow?.logo_path || '/img/university-logo.png'
      },
      filters: await this.resolveFilterNames({ college_id, dept_id, level_id, cohort_id, campus_id }),
      term: { ...termInfo.term, total_weeks: termInfo.total_weeks },
      week,
      total_weeks: termInfo.total_weeks,
      weeks,
      cohorts: [],
      grandTotals: { present: 0, absent: 0, late: 0, excused: 0, records: 0, lectures_delivered: 0 }
    };

    for (const cohort of cohorts) {
      report.cohorts.push(await this.buildAttendanceCohortData(cohort, week, report.grandTotals));
    }

    return report;
  }

  async resolveFilterNames({ college_id, dept_id, level_id, cohort_id, semester, campus_id }) {
    const names = { college_name: '', dept_name: '', level_label: '', cohort_name: '', semester_label: '', campus_name: '' };
    if (college_id) {
      const c = await db('colleges').where('id', college_id).first();
      names.college_name = c ? c.name_ar : '';
    }
    if (dept_id) {
      const d = await db('departments').where('id', dept_id).first();
      names.dept_name = d ? d.name_ar : '';
    }
    if (level_id) {
      const l = await db('levels').where('id', level_id).first();
      names.level_label = l ? `المستوى ${l.level_number}` : '';
    }
    if (cohort_id) {
      const co = await db('cohorts').where('id', cohort_id).first();
      names.cohort_name = co ? co.name : '';
    }
    if (campus_id) {
      const cp = await db('campuses').where('id', campus_id).first();
      names.campus_name = cp ? cp.name_ar : '';
    }
    if (semester) {
      names.semester_label = Number(semester) === 2 ? 'الفصل الثاني' : 'الفصل الأول';
    }
    names.any = !!(names.college_name || names.dept_name || names.level_label || names.cohort_name || names.semester_label || names.campus_name);
    return names;
  }

  async buildAttendanceCohortData(cohort, week, grandTotals) {
    const schedule = await db('cohort_course_schedules')
      .join('courses', 'cohort_course_schedules.course_id', 'courses.id')
      .where('cohort_course_schedules.cohort_id', cohort.id)
      .orderBy('cohort_course_schedules.order_index');

    const cohortTotals = { present: 0, absent: 0, late: 0, excused: 0, records: 0, lectures_delivered: 0 };
    const courses = [];

    for (const sched of schedule) {
      const assignment = await db('teaching_assignments')
        .where({ cohort_id: cohort.id, course_id: sched.course_id })
        .first();
      if (!assignment) continue;

      const instructors = await db('assignment_instructors')
        .join('instructors', 'assignment_instructors.instructor_id', 'instructors.id')
        .where('assignment_instructors.assignment_id', assignment.id)
        .select('instructors.*');
      const tas = await db('assignment_tas')
        .join('teaching_assistants', 'assignment_tas.ta_id', 'teaching_assistants.id')
        .where('assignment_tas.assignment_id', assignment.id)
        .select('teaching_assistants.*');

      let instructorDisplay;
      if (assignment.teaching_mode === 'platform') instructorDisplay = 'منصة';
      else if (assignment.teaching_mode === 'online') instructorDisplay = 'أونلاين';
      else instructorDisplay = instructors.map(i => `${i.title}${i.first_name} ${i.last_name}`).join(' + ');

      const records = await db('instructor_attendance')
        .where('assignment_id', assignment.id)
        .whereBetween('date', [week.date_from, week.date_to])
        .orderBy('date');

      const summary = { present: 0, absent: 0, late: 0, excused: 0, lectures_delivered: 0 };
      const recordRows = records.map(r => {
        summary[r.status] = (summary[r.status] || 0) + 1;
        summary.lectures_delivered += r.lectures_delivered || 0;
        const d = asDate(r.date);
        return {
          date: toISODate(d),
          day_name: DAY_NAMES_AR[d.getDay()],
          status: r.status,
          status_label: STATUS_LABELS_AR[r.status] || r.status,
          lectures_delivered: r.lectures_delivered || 0,
          notes: r.notes || ''
        };
      });

      cohortTotals.present += summary.present;
      cohortTotals.absent += summary.absent;
      cohortTotals.late += summary.late;
      cohortTotals.excused += summary.excused;
      cohortTotals.records += records.length;
      cohortTotals.lectures_delivered += summary.lectures_delivered;

      courses.push({
        course_name_en: sched.name_en,
        course_code: sched.code,
        has_lab: sched.has_lab,
        instructor: instructorDisplay,
        ta: tas.map(t => `${t.first_name} ${t.last_name}`).join(', '),
        teaching_mode: assignment.teaching_mode,
        records: recordRows,
        summary
      });
    }

    grandTotals.present += cohortTotals.present;
    grandTotals.absent += cohortTotals.absent;
    grandTotals.late += cohortTotals.late;
    grandTotals.excused += cohortTotals.excused;
    grandTotals.records += cohortTotals.records;
    grandTotals.lectures_delivered += cohortTotals.lectures_delivered;

    return {
      id: cohort.id,
      name: cohort.name,
      dept_name_ar: cohort.dept_name_ar,
      level_number: cohort.level_number,
      courses,
      totals: cohortTotals
    };
  }
}

module.exports = new ReportService();
