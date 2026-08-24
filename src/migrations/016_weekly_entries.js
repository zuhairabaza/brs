exports.up = function(knex) {
  return knex.schema.createTable('weekly_entries', t => {
    t.increments('id').primary();
    t.integer('assignment_id').unsigned().notNullable()
      .references('id').inTable('teaching_assignments').onDelete('CASCADE');
    t.integer('period_id').unsigned().notNullable()
      .references('id').inTable('weekly_report_periods').onDelete('CASCADE');
    t.integer('lectures_count').unsigned().defaultTo(0);
    t.integer('labs_count').unsigned().defaultTo(0);
    t.boolean('midterm').defaultTo(false);
    t.boolean('sim').defaultTo(false);
    t.boolean('test').defaultTo(false);
    t.boolean('quiz').defaultTo(false);
    t.text('notes');
    t.unique(['assignment_id', 'period_id']);
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('weekly_entries');
};
