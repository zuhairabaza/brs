exports.seed = async function(knex) {
  await knex('cohort_course_schedules').del();
  const cohortCourses = [];

  // CS2 cohort courses (plan 1)
  const cs2Courses = [1, 2, 16, 23];
  cs2Courses.forEach((cid, i) => cohortCourses.push({ cohort_id: 1, course_id: cid, order_index: i + 1 }));

  // CS4 cohort courses (plan 2)
  const cs4Courses = [3, 4, 5, 6, 17];
  cs4Courses.forEach((cid, i) => cohortCourses.push({ cohort_id: 2, course_id: cid, order_index: i + 1 }));

  // CS6 cohort courses (plan 3)
  const cs6Courses = [7, 8, 9, 10, 18];
  cs6Courses.forEach((cid, i) => cohortCourses.push({ cohort_id: 3, course_id: cid, order_index: i + 1 }));

  // CS8 cohort courses (plan 4)
  const cs8Courses = [11, 12, 13, 14];
  cs8Courses.forEach((cid, i) => cohortCourses.push({ cohort_id: 4, course_id: cid, order_index: i + 1 }));

  // IS2 cohort courses (plan 5)
  const is2Courses = [1, 2, 16, 23];
  is2Courses.forEach((cid, i) => cohortCourses.push({ cohort_id: 5, course_id: cid, order_index: i + 1 }));

  // IS4 cohort courses (plan 6)
  const is4Courses = [5, 17, 18, 19, 3];
  is4Courses.forEach((cid, i) => cohortCourses.push({ cohort_id: 6, course_id: cid, order_index: i + 1 }));

  // IS6 cohort courses (plan 7)
  const is6Courses = [20, 21, 22, 8, 6];
  is6Courses.forEach((cid, i) => cohortCourses.push({ cohort_id: 7, course_id: cid, order_index: i + 1 }));

  // IS8 cohort courses (plan 8)
  const is8Courses = [13, 14, 11, 12];
  is8Courses.forEach((cid, i) => cohortCourses.push({ cohort_id: 8, course_id: cid, order_index: i + 1 }));

  // IT2 cohort courses (plan 9)
  const it2Courses = [23, 1, 2, 16];
  it2Courses.forEach((cid, i) => cohortCourses.push({ cohort_id: 9, course_id: cid, order_index: i + 1 }));

  // IT4 cohort courses (plan 10)
  const it4Courses = [24, 25, 26, 19];
  it4Courses.forEach((cid, i) => cohortCourses.push({ cohort_id: 10, course_id: cid, order_index: i + 1 }));

  // IT6 cohort courses (plan 11)
  const it6Courses = [27, 11, 21, 8];
  it6Courses.forEach((cid, i) => cohortCourses.push({ cohort_id: 11, course_id: cid, order_index: i + 1 }));

  await knex('cohort_course_schedules').insert(cohortCourses);
};
