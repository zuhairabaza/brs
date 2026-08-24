exports.seed = async function(knex) {
  await knex('weekly_entries').del();
  const entries = [];

  // Helper: get assignment id by cohort_id + course_id
  const getAssignmentId = async (cohortId, courseId) => {
    const row = await knex('teaching_assignments').where({ cohort_id: cohortId, course_id: courseId }).first();
    return row ? row.id : null;
  };

  // Week 5 cumulative data simulation (1-5 lectures per course per week, accumulated)
  const weekData = [
    // CS2 courses
    { cohort: 1, course: 1,  lec: 2, lab: 2, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 1, course: 2,  lec: 2, lab: 2, quiz: true,  sim: false, midterm: false, test: false },
    { cohort: 1, course: 16, lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 1, course: 23, lec: 2, lab: 0, quiz: false, sim: false, midterm: false, test: false },

    // CS4 courses
    { cohort: 2, course: 3,  lec: 2, lab: 2, quiz: false, sim: false, midterm: false, test: true },
    { cohort: 2, course: 4,  lec: 2, lab: 1, quiz: false, sim: false, midterm: true,  test: false },
    { cohort: 2, course: 5,  lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 2, course: 6,  lec: 2, lab: 1, quiz: false, sim: true,  midterm: false, test: false },
    { cohort: 2, course: 17, lec: 2, lab: 0, quiz: false, sim: false, midterm: false, test: false },

    // CS6 courses
    { cohort: 3, course: 7,  lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 3, course: 8,  lec: 2, lab: 0, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 3, course: 9,  lec: 2, lab: 1, quiz: true,  sim: false, midterm: false, test: false },
    { cohort: 3, course: 10, lec: 2, lab: 0, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 3, course: 18, lec: 2, lab: 0, quiz: false, sim: false, midterm: false, test: false },

    // CS8 courses
    { cohort: 4, course: 11, lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 4, course: 12, lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 4, course: 13, lec: 2, lab: 0, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 4, course: 14, lec: 1, lab: 0, quiz: false, sim: false, midterm: false, test: false },

    // IS2 courses
    { cohort: 5, course: 1,  lec: 2, lab: 2, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 5, course: 2,  lec: 2, lab: 2, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 5, course: 16, lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: true },
    { cohort: 5, course: 23, lec: 2, lab: 0, quiz: false, sim: false, midterm: false, test: false },

    // IS4 courses
    { cohort: 6, course: 5,  lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 6, course: 17, lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 6, course: 18, lec: 2, lab: 0, quiz: false, sim: false, midterm: true,  test: false },
    { cohort: 6, course: 19, lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 6, course: 3,  lec: 2, lab: 2, quiz: false, sim: false, midterm: false, test: false },

    // IS6 courses
    { cohort: 7, course: 20, lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 7, course: 21, lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 7, course: 22, lec: 2, lab: 0, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 7, course: 8,  lec: 2, lab: 0, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 7, course: 6,  lec: 2, lab: 1, quiz: true,  sim: false, midterm: false, test: false },

    // IS8 courses
    { cohort: 8, course: 13, lec: 2, lab: 0, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 8, course: 14, lec: 1, lab: 0, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 8, course: 11, lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 8, course: 12, lec: 2, lab: 1, quiz: false, sim: false, midterm: true,  test: false },

    // IT2 courses
    { cohort: 9,  course: 23, lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 9,  course: 1,  lec: 2, lab: 2, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 9,  course: 2,  lec: 2, lab: 2, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 9,  course: 16, lec: 2, lab: 0, quiz: false, sim: false, midterm: false, test: false },

    // IT4 courses
    { cohort: 10, course: 24, lec: 2, lab: 2, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 10, course: 25, lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: true },
    { cohort: 10, course: 26, lec: 2, lab: 2, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 10, course: 19, lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },

    // IT6 courses
    { cohort: 11, course: 27, lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 11, course: 11, lec: 2, lab: 1, quiz: false, sim: false, midterm: false, test: false },
    { cohort: 11, course: 21, lec: 2, lab: 1, quiz: false, sim: false, midterm: true,  test: false },
    { cohort: 11, course: 8,  lec: 2, lab: 0, quiz: false, sim: false, midterm: false, test: false }
  ];

  for (const d of weekData) {
    const aid = await getAssignmentId(d.cohort, d.course);
    if (aid) {
      entries.push({
        assignment_id: aid,
        period_id: 5,
        lectures_count: d.lec,
        labs_count: d.lab,
        midterm: d.midterm,
        sim: d.sim,
        test: d.test,
        quiz: d.quiz
      });
    }
  }

  // Also add entries for weeks 1-4 (cumulative build-up)
  for (let week = 1; week <= 4; week++) {
    for (const d of weekData) {
      const aid = await getAssignmentId(d.cohort, d.course);
      if (aid) {
        entries.push({
          assignment_id: aid,
          period_id: week,
          lectures_count: d.lec,
          labs_count: d.lab,
          midterm: false,
          sim: false,
          test: false,
          quiz: false
        });
      }
    }
  }

  if (entries.length) await knex('weekly_entries').insert(entries);
};
