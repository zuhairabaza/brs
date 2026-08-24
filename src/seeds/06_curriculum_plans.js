exports.seed = async function(knex) {
  await knex('curriculum_plans').del();
  await knex('curriculum_plans').insert([
    { id: 1,  department_id: 1, level_id: 1, version_year: 2024, semester: 1 },
    { id: 2,  department_id: 1, level_id: 2, version_year: 2024, semester: 1 },
    { id: 3,  department_id: 1, level_id: 3, version_year: 2024, semester: 1 },
    { id: 4,  department_id: 1, level_id: 4, version_year: 2024, semester: 1 },
    { id: 5,  department_id: 1, level_id: 5, version_year: 2024, semester: 1 },
    { id: 6,  department_id: 2, level_id: 1, version_year: 2024, semester: 1 },
    { id: 7,  department_id: 2, level_id: 2, version_year: 2024, semester: 1 },
    { id: 8,  department_id: 2, level_id: 3, version_year: 2024, semester: 1 },
    { id: 9,  department_id: 2, level_id: 4, version_year: 2024, semester: 1 },
    { id: 10, department_id: 2, level_id: 5, version_year: 2024, semester: 1 },
    { id: 11, department_id: 3, level_id: 1, version_year: 2024, semester: 1 },
    { id: 12, department_id: 3, level_id: 2, version_year: 2024, semester: 1 },
    { id: 13, department_id: 3, level_id: 3, version_year: 2024, semester: 1 },
    { id: 14, department_id: 3, level_id: 4, version_year: 2024, semester: 1 },
    { id: 15, department_id: 3, level_id: 5, version_year: 2024, semester: 1 }
  ]);
};
