exports.up = function(knex) {
  return knex.schema.createTable('lecture_schedules', t => {
    t.increments('id').primary();
    t.integer('assignment_id').unsigned().notNullable()
      .references('id').inTable('teaching_assignments').onDelete('CASCADE');
    t.enum('day_of_week', ['Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday']).notNullable();
    t.time('start_time').notNullable();
    t.time('end_time').notNullable();
    t.string('room', 100);
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('lecture_schedules');
};
