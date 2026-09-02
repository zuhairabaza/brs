exports.up = function(knex) {
  return knex.schema
    .alterTable('users', t => {
      t.integer('campus_id').unsigned().nullable()
        .references('id').inTable('campuses').onDelete('SET NULL');
    })
    .alterTable('instructors', t => {
      t.integer('campus_id').unsigned().nullable()
        .references('id').inTable('campuses').onDelete('SET NULL');
    })
    .alterTable('teaching_assistants', t => {
      t.integer('campus_id').unsigned().nullable()
        .references('id').inTable('campuses').onDelete('SET NULL');
    })
    .alterTable('cohorts', t => {
      t.integer('campus_id').unsigned().nullable()
        .references('id').inTable('campuses').onDelete('SET NULL');
    });
};
exports.down = function(knex) {
  return knex.schema
    .alterTable('users', t => t.dropColumn('campus_id'))
    .alterTable('instructors', t => t.dropColumn('campus_id'))
    .alterTable('teaching_assistants', t => t.dropColumn('campus_id'))
    .alterTable('cohorts', t => t.dropColumn('campus_id'));
};