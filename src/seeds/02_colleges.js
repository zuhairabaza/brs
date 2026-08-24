exports.seed = async function(knex) {
  await knex('colleges').del();
  await knex('colleges').insert([
    { id: 1, name_ar: 'كلية علوم الحاسوب وتقانة المعلومات', name_en: 'College of Computer Science and Information Technology', code: 'CSIT', university_id: 1 }
  ]);
};
