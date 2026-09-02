exports.seed = async function(knex) {
  await knex('campuses').del();
  await knex('campuses').insert([
    { id: 1, name_ar: 'مجمع الخرطوم', name_en: 'Khartoum Campus', code: 'KRT', university_id: 1 },
    { id: 2, name_ar: 'مجمع بورتسودان', name_en: 'Port Sudan Campus', code: 'PTS', university_id: 1 },
    { id: 3, name_ar: 'مجمع القاهرة', name_en: 'Cairo Campus', code: 'CAI', university_id: 1 },
    { id: 4, name_ar: 'مجمع الرياض', name_en: 'Riyadh Campus', code: 'RUH', university_id: 1 }
  ]);
};