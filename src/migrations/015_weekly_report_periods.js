exports.up = function(knex) {
  return knex.schema.createTable('weekly_report_periods', t => {
    t.increments('id').primary();
    t.integer('week_number').notNullable();
    t.date('date_from').notNullable();
    t.date('date_to').notNullable();
    t.integer('academic_year').notNullable();
    t.integer('semester').notNullable();
    t.unique(['week_number', 'academic_year', 'semester']);
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('weekly_report_periods');
};
