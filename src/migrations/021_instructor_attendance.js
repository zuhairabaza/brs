exports.up = function(knex) {
  return knex.schema.createTable('instructor_attendance', t => {
    t.increments('id').primary();
    t.integer('assignment_id').unsigned().notNullable()
      .references('id').inTable('teaching_assignments').onDelete('CASCADE');
    t.date('date').notNullable();
    t.enum('status', ['present', 'absent', 'late', 'excused']).defaultTo('present');
    t.integer('lectures_delivered').unsigned().defaultTo(0);
    t.text('notes');
    t.integer('recorded_by').unsigned().nullable()
      .references('id').inTable('users').onDelete('SET NULL');
    t.unique(['assignment_id', 'date']);
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('instructor_attendance');
};
