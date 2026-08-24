exports.seed = async function(knex) {
  await knex('universities').del();
  await knex('universities').insert([
    { id: 1, name_ar: 'جامعة البيان', name_en: 'Al-Bayan University', logo_path: '/img/university-logo.png' }
  ]);
};
