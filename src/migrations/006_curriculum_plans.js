exports.up = function(knex) {
  return knex.schema.createTable('curriculum_plans', t => {
    t.increments('id').primary();
    t.integer('department_id').unsigned().notNullable()
      .references('id').inTable('departments').onDelete('CASCADE');
    t.integer('level_id').unsigned().notNullable()
      .references('id').inTable('levels').onDelete('CASCADE');
    t.integer('version_year').notNullable();
    t.integer('semester').notNullable();
    t.unique(['department_id', 'level_id', 'version_year', 'semester'], { indexName: 'uniq_plan_dept_level' });
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('curriculum_plans');
};
