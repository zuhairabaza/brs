exports.up = function(knex) {
  return knex.schema.createTable('courses', t => {
    t.increments('id').primary();
    t.string('name_ar', 500).notNullable();
    t.string('name_en', 500).notNullable();
    t.string('code', 50).notNullable().unique();
    t.integer('theory_hours').unsigned().defaultTo(0);
    t.integer('lab_hours').unsigned().defaultTo(0);
    t.boolean('has_lab').defaultTo(false);
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('courses');
};
