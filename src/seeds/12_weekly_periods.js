exports.seed = async function(knex) {
  await knex('weekly_report_periods').del();
  await knex('weekly_report_periods').insert([
    { id: 1, week_number: 1, date_from: '2024-09-01', date_to: '2024-09-07', academic_year: 2024, semester: 1 },
    { id: 2, week_number: 2, date_from: '2024-09-08', date_to: '2024-09-14', academic_year: 2024, semester: 1 },
    { id: 3, week_number: 3, date_from: '2024-09-15', date_to: '2024-09-21', academic_year: 2024, semester: 1 },
    { id: 4, week_number: 4, date_from: '2024-09-22', date_to: '2024-09-28', academic_year: 2024, semester: 1 },
    { id: 5, week_number: 5, date_from: '2024-09-29', date_to: '2024-10-05', academic_year: 2024, semester: 1 },
    { id: 6, week_number: 6, date_from: '2024-10-06', date_to: '2024-10-12', academic_year: 2024, semester: 1 },
    { id: 7, week_number: 7, date_from: '2024-10-13', date_to: '2024-10-19', academic_year: 2024, semester: 1 },
    { id: 8, week_number: 8, date_from: '2024-10-20', date_to: '2024-10-26', academic_year: 2024, semester: 1 }
  ]);
};
