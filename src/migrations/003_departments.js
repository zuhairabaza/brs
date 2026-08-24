exports.up = function(knex) {
  return knex.schema.createTable('departments', t => {
    t.increments('id').primary();
    t.string('name_ar', 255).notNullable();
    t.string('name_en', 255).notNullable();
    t.string('code', 50).notNullable().unique();
    t.integer('college_id').unsigned().notNullable()
      .references('id').inTable('colleges').onDelete('CASCADE');
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('departments');
};
