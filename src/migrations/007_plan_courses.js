exports.up = function(knex) {
  return knex.schema.createTable('plan_courses', t => {
    t.increments('id').primary();
    t.integer('plan_id').unsigned().notNullable()
      .references('id').inTable('curriculum_plans').onDelete('CASCADE');
    t.integer('course_id').unsigned().notNullable()
      .references('id').inTable('courses').onDelete('CASCADE');
    t.integer('credits').unsigned().notNullable();
    t.enum('course_type', ['theory', 'lab', 'both']).defaultTo('theory');
    t.unique(['plan_id', 'course_id']);
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('plan_courses');
};
