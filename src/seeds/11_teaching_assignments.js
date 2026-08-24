exports.seed = async function(knex) {
  await knex('teaching_assignments').del();
  const assignments = [];

  // CS2 assignments
  assignments.push({ cohort_id: 1, course_id: 1, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 1, course_id: 2, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 1, course_id: 16, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 1, course_id: 23, teaching_mode: 'platform' });

  // CS4 assignments
  assignments.push({ cohort_id: 2, course_id: 3, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 2, course_id: 4, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 2, course_id: 5, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 2, course_id: 6, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 2, course_id: 17, teaching_mode: 'online' });

  // CS6 assignments
  assignments.push({ cohort_id: 3, course_id: 7, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 3, course_id: 8, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 3, course_id: 9, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 3, course_id: 10, teaching_mode: 'online' });
  assignments.push({ cohort_id: 3, course_id: 18, teaching_mode: 'platform' });

  // CS8 assignments
  assignments.push({ cohort_id: 4, course_id: 11, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 4, course_id: 12, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 4, course_id: 13, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 4, course_id: 14, teaching_mode: 'on_site' });

  // IS2 assignments
  assignments.push({ cohort_id: 5, course_id: 1, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 5, course_id: 2, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 5, course_id: 16, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 5, course_id: 23, teaching_mode: 'platform' });

  // IS4 assignments
  assignments.push({ cohort_id: 6, course_id: 5, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 6, course_id: 17, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 6, course_id: 18, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 6, course_id: 19, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 6, course_id: 3, teaching_mode: 'on_site' });

  // IS6 assignments
  assignments.push({ cohort_id: 7, course_id: 20, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 7, course_id: 21, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 7, course_id: 22, teaching_mode: 'online' });
  assignments.push({ cohort_id: 7, course_id: 8, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 7, course_id: 6, teaching_mode: 'on_site' });

  // IS8 assignments
  assignments.push({ cohort_id: 8, course_id: 13, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 8, course_id: 14, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 8, course_id: 11, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 8, course_id: 12, teaching_mode: 'on_site' });

  // IT2 assignments
  assignments.push({ cohort_id: 9, course_id: 23, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 9, course_id: 1, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 9, course_id: 2, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 9, course_id: 16, teaching_mode: 'online' });

  // IT4 assignments
  assignments.push({ cohort_id: 10, course_id: 24, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 10, course_id: 25, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 10, course_id: 26, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 10, course_id: 19, teaching_mode: 'on_site' });

  // IT6 assignments
  assignments.push({ cohort_id: 11, course_id: 27, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 11, course_id: 11, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 11, course_id: 21, teaching_mode: 'on_site' });
  assignments.push({ cohort_id: 11, course_id: 8, teaching_mode: 'on_site' });

  await knex('teaching_assignments').insert(assignments);

  // Now assign instructors and TAs
  const allAssignments = await knex('teaching_assignments').select('*');
  const assignmentInstructors = [];
  const assignmentTas = [];

  const instructorMap = {};
  allAssignments.forEach(a => {
    const key = `${a.cohort_id}-${a.course_id}`;
    instructorMap[key] = a.id;
  });

  // CS2: Intro CS (d.Raymond), Python (d.Sara), Intro IS (A.Zuhair), IT Intro (platform - no instructor)
  if (instructorMap['1-1']) assignmentInstructors.push({ assignment_id: instructorMap['1-1'], instructor_id: 1 });
  if (instructorMap['1-2']) assignmentInstructors.push({ assignment_id: instructorMap['1-2'], instructor_id: 4 });
  if (instructorMap['1-16']) assignmentInstructors.push({ assignment_id: instructorMap['1-16'], instructor_id: 2 });

  // CS4: Java (A.Zuhair), Data Structures (d.Raymond + A.Mohamed), DB (A.Mohamed), Networks (A.Zuhair), SAD (online - no instructor)
  if (instructorMap['2-3']) assignmentInstructors.push({ assignment_id: instructorMap['2-3'], instructor_id: 2 });
  if (instructorMap['2-4']) assignmentInstructors.push({ assignment_id: instructorMap['2-4'], instructor_id: 1 });
  if (instructorMap['2-4']) assignmentTas.push({ assignment_id: instructorMap['2-4'], ta_id: 1 });
  if (instructorMap['2-5']) assignmentInstructors.push({ assignment_id: instructorMap['2-5'], instructor_id: 3 });
  if (instructorMap['2-5']) assignmentTas.push({ assignment_id: instructorMap['2-5'], ta_id: 1 });
  if (instructorMap['2-6']) assignmentInstructors.push({ assignment_id: instructorMap['2-6'], instructor_id: 2 });

  // CS6: OS (d.Fatima), SE (d.Raymond), AI (A.Khaled), HCI (online - no instructor), MIS (platform - no instructor)
  if (instructorMap['3-7']) assignmentInstructors.push({ assignment_id: instructorMap['3-7'], instructor_id: 6 });
  if (instructorMap['3-8']) assignmentInstructors.push({ assignment_id: instructorMap['3-8'], instructor_id: 1 });
  if (instructorMap['3-9']) assignmentInstructors.push({ assignment_id: instructorMap['3-9'], instructor_id: 7 });

  // CS8: Cyber Security (A.Ahmed), ML (d.Noura), Research (d.Sara), Senior 1 (d.Raymond)
  if (instructorMap['4-11']) assignmentInstructors.push({ assignment_id: instructorMap['4-11'], instructor_id: 5 });
  if (instructorMap['4-12']) assignmentInstructors.push({ assignment_id: instructorMap['4-12'], instructor_id: 8 });
  if (instructorMap['4-13']) assignmentInstructors.push({ assignment_id: instructorMap['4-13'], instructor_id: 4 });
  if (instructorMap['4-14']) assignmentInstructors.push({ assignment_id: instructorMap['4-14'], instructor_id: 1 });

  // IS2: same shared courses with CS2
  if (instructorMap['5-1']) assignmentInstructors.push({ assignment_id: instructorMap['5-1'], instructor_id: 1 });
  if (instructorMap['5-2']) assignmentInstructors.push({ assignment_id: instructorMap['5-2'], instructor_id: 4 });
  if (instructorMap['5-16']) assignmentInstructors.push({ assignment_id: instructorMap['5-16'], instructor_id: 2 });

  // IS4: DB (A.Mohamed), SAD (A.Ahmed), MIS (d.Fatima), Network Mgmt (A.Zuhair), Java (A.Zuhair + A.Mohamed)
  if (instructorMap['6-5']) assignmentInstructors.push({ assignment_id: instructorMap['6-5'], instructor_id: 3 });
  if (instructorMap['6-17']) assignmentInstructors.push({ assignment_id: instructorMap['6-17'], instructor_id: 5 });
  if (instructorMap['6-18']) assignmentInstructors.push({ assignment_id: instructorMap['6-18'], instructor_id: 6 });
  if (instructorMap['6-19']) assignmentInstructors.push({ assignment_id: instructorMap['6-19'], instructor_id: 2 });
  if (instructorMap['6-3']) assignmentInstructors.push({ assignment_id: instructorMap['6-3'], instructor_id: 2 });
  if (instructorMap['6-3']) assignmentInstructors.push({ assignment_id: instructorMap['6-3'], instructor_id: 3 });

  // IS6: Multimedia (d.Noura), InfoSec (A.Ahmed), E-Commerce (online - no instructor), SE (d.Raymond), Networks (A.Zuhair)
  if (instructorMap['7-20']) assignmentInstructors.push({ assignment_id: instructorMap['7-20'], instructor_id: 8 });
  if (instructorMap['7-21']) assignmentInstructors.push({ assignment_id: instructorMap['7-21'], instructor_id: 5 });
  if (instructorMap['7-8']) assignmentInstructors.push({ assignment_id: instructorMap['7-8'], instructor_id: 1 });
  if (instructorMap['7-6']) assignmentInstructors.push({ assignment_id: instructorMap['7-6'], instructor_id: 2 });

  // IS8: Research (d.Sara), Senior 1 (d.Fatima), Cyber Security (A.Ahmed), ML (d.Noura)
  if (instructorMap['8-13']) assignmentInstructors.push({ assignment_id: instructorMap['8-13'], instructor_id: 4 });
  if (instructorMap['8-14']) assignmentInstructors.push({ assignment_id: instructorMap['8-14'], instructor_id: 6 });
  if (instructorMap['8-11']) assignmentInstructors.push({ assignment_id: instructorMap['8-11'], instructor_id: 5 });
  if (instructorMap['8-12']) assignmentInstructors.push({ assignment_id: instructorMap['8-12'], instructor_id: 8 });

  // IT2: IT Intro (A.Ahmed), Intro CS (d.Raymond), Python (d.Sara), Intro IS (online - no instructor)
  if (instructorMap['9-23']) assignmentInstructors.push({ assignment_id: instructorMap['9-23'], instructor_id: 5 });
  if (instructorMap['9-1']) assignmentInstructors.push({ assignment_id: instructorMap['9-1'], instructor_id: 1 });
  if (instructorMap['9-2']) assignmentInstructors.push({ assignment_id: instructorMap['9-2'], instructor_id: 4 });

  // IT4: PC Maint (A.Khaled), DB Admin (A.Mohamed), Web Prog (d.Fatima), Network Mgmt (A.Zuhair)
  if (instructorMap['10-24']) assignmentInstructors.push({ assignment_id: instructorMap['10-24'], instructor_id: 7 });
  if (instructorMap['10-25']) assignmentInstructors.push({ assignment_id: instructorMap['10-25'], instructor_id: 3 });
  if (instructorMap['10-26']) assignmentInstructors.push({ assignment_id: instructorMap['10-26'], instructor_id: 6 });
  if (instructorMap['10-19']) assignmentInstructors.push({ assignment_id: instructorMap['10-19'], instructor_id: 2 });

  // IT6: Adv Networks (A.Zuhair), Cyber Security (A.Ahmed), InfoSec (d.Noura), SE (d.Raymond)
  if (instructorMap['11-27']) assignmentInstructors.push({ assignment_id: instructorMap['11-27'], instructor_id: 2 });
  if (instructorMap['11-11']) assignmentInstructors.push({ assignment_id: instructorMap['11-11'], instructor_id: 5 });
  if (instructorMap['11-21']) assignmentInstructors.push({ assignment_id: instructorMap['11-21'], instructor_id: 8 });
  if (instructorMap['11-8']) assignmentInstructors.push({ assignment_id: instructorMap['11-8'], instructor_id: 1 });

  if (assignmentInstructors.length) await knex('assignment_instructors').insert(assignmentInstructors);
  if (assignmentTas.length) await knex('assignment_tas').insert(assignmentTas);
};
