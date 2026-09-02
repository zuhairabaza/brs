exports.seed = async function(knex) {
  await knex('cohorts').del();
  await knex('cohorts').insert([
    // CS cohorts
    { id: 1,  plan_id: 1, name: 'CS2', academic_year: 2024, semester: 1, campus_id: 1 },
    { id: 2,  plan_id: 2, name: 'CS4', academic_year: 2024, semester: 1, campus_id: 1 },
    { id: 3,  plan_id: 3, name: 'CS6', academic_year: 2024, semester: 1, campus_id: 1 },
    { id: 4,  plan_id: 4, name: 'CS8', academic_year: 2024, semester: 1, campus_id: 1 },
    // IS cohorts
    { id: 5,  plan_id: 5, name: 'IS2', academic_year: 2024, semester: 1, campus_id: 1 },
    { id: 6,  plan_id: 6, name: 'IS4', academic_year: 2024, semester: 1, campus_id: 1 },
    { id: 7,  plan_id: 7, name: 'IS6', academic_year: 2024, semester: 1, campus_id: 1 },
    { id: 8,  plan_id: 8, name: 'IS8', academic_year: 2024, semester: 1, campus_id: 1 },
    // IT cohorts
    { id: 9,  plan_id: 9, name: 'IT2', academic_year: 2024, semester: 1, campus_id: 1 },
    { id: 10, plan_id: 10, name: 'IT4', academic_year: 2024, semester: 1, campus_id: 1 },
    { id: 11, plan_id: 11, name: 'IT6', academic_year: 2024, semester: 1, campus_id: 1 },
    // Second-campus CS cohorts (Port Sudan campus)
    { id: 12, plan_id: 1, name: 'CS2-PTS', academic_year: 2024, semester: 1, campus_id: 2 },
    { id: 13, plan_id: 2, name: 'CS4-PTS', academic_year: 2024, semester: 1, campus_id: 2 }
  ]);
};
