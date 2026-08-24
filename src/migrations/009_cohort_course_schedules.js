exports.up = function(knex) {
  return knex.schema.createTable('cohort_course_schedules', t => {
    t.increments('id').primary();
    t.integer('cohort_id').unsigned().notNullable()
      .references('id').inTable('cohorts').onDelete('CASCADE');
    t.integer('course_id').unsigned().notNullable()
      .references('id').inTable('courses').onDelete('CASCADE');
    t.integer('order_index').unsigned().notNullable();
    t.unique(['cohort_id', 'course_id']);
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('cohort_course_schedules');
};
