exports.up = function(knex) {
  return knex.schema.createTable('teaching_assignments', t => {
    t.increments('id').primary();
    t.integer('cohort_id').unsigned().notNullable()
      .references('id').inTable('cohorts').onDelete('CASCADE');
    t.integer('course_id').unsigned().notNullable()
      .references('id').inTable('courses').onDelete('CASCADE');
    t.enum('teaching_mode', ['on_site', 'online', 'platform']).defaultTo('on_site');
    t.unique(['cohort_id', 'course_id']);
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('teaching_assignments');
};
