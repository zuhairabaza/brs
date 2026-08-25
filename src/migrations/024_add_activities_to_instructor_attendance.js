exports.up = function(knex) {
  return knex.schema.alterTable('instructor_attendance', t => {
    t.boolean('has_midterm').defaultTo(false);
    t.boolean('has_quiz').defaultTo(false);
    t.boolean('has_seminar').defaultTo(false);
    t.boolean('has_test').defaultTo(false);
  });
};
exports.down = function(knex) {
  return knex.schema.alterTable('instructor_attendance', t => {
    t.dropColumns(['has_midterm', 'has_quiz', 'has_seminar', 'has_test']);
  });
};
