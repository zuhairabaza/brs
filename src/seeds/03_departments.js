exports.seed = async function(knex) {
  await knex('departments').del();
  await knex('departments').insert([
    { id: 1, name_ar: 'علوم حاسوب', name_en: 'Computer Science', code: 'CS', college_id: 1 },
    { id: 2, name_ar: 'نظم معلومات', name_en: 'Information Systems', code: 'IS', college_id: 1 },
    { id: 3, name_ar: 'دبلوم تقنية معلومات', name_en: 'Information Technology Diploma', code: 'IT', college_id: 1 }
  ]);
};
