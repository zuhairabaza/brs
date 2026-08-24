exports.seed = async function(knex) {
  await knex('teaching_assistants').del();
  await knex('teaching_assistants').insert([
    { id: 1, first_name: 'محمد', last_name: 'حامد', email: 'ta.mohamed@albayan.edu' },
    { id: 2, first_name: 'عمر', last_name: 'ال宿舎', email: 'ta.omar@albayan.edu' },
    { id: 3, first_name: 'ليلى', last_name: 'الحسني', email: 'ta.layla@albayan.edu' }
  ]);
};
