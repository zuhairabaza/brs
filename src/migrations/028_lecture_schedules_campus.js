exports.up = function(knex) {
  return knex.schema.alterTable('lecture_schedules', t => {
    t.integer('campus_id').unsigned().nullable()
      .references('id').inTable('campuses').onDelete('SET NULL');
  });
};

exports.down = function(knex) {
  return knex.schema.alterTable('lecture_schedules', t => {
    t.dropColumn('campus_id');
  });
};
