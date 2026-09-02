exports.seed = async function(knex) {
  await knex('teaching_assistants').del();
  await knex('teaching_assistants').insert([
    { id: 1, first_name: 'محمد', last_name: 'حامد', email: 'ta.mohamed@albayan.edu', campus_id: 1 },
    { id: 2, first_name: 'عمر', last_name: 'ال宿舎', email: 'ta.omar@albayan.edu', campus_id: 1 },
    { id: 3, first_name: 'ليلى', last_name: 'الحسني', email: 'ta.layla@albayan.edu', campus_id: 1 },
    { id: 4, first_name: 'رانيا', last_name: 'عبد الرحمن', email: 'ta.rania@albayan.edu', campus_id: 2 }
  ]);
};
