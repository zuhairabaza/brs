exports.up = function(knex) {
  return knex.schema.createTable('cohorts', t => {
    t.increments('id').primary();
    t.integer('plan_id').unsigned().notNullable()
      .references('id').inTable('curriculum_plans').onDelete('CASCADE');
    t.string('name', 100).notNullable();
    t.integer('academic_year').notNullable();
    t.integer('semester').notNullable();
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('cohorts');
};
