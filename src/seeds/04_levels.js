exports.seed = async function(knex) {
  await knex('levels').del();
  await knex('levels').insert([
    { id: 1, level_number: 1, code: '1' },
    { id: 2, level_number: 2, code: '2' },
    { id: 3, level_number: 3, code: '3' },
    { id: 4, level_number: 4, code: '4' },
    { id: 5, level_number: 5, code: '5' }
  ]);
};
