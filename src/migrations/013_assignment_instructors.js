exports.up = function(knex) {
  return knex.schema.createTable('assignment_instructors', t => {
    t.increments('id').primary();
    t.integer('assignment_id').unsigned().notNullable()
      .references('id').inTable('teaching_assignments').onDelete('CASCADE');
    t.integer('instructor_id').unsigned().notNullable()
      .references('id').inTable('instructors').onDelete('CASCADE');
    t.unique(['assignment_id', 'instructor_id']);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('assignment_instructors');
};
