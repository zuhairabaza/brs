exports.up = function(knex) {
  return knex.schema.createTable('universities', t => {
    t.increments('id').primary();
    t.string('name_ar', 255).notNullable();
    t.string('name_en', 255).notNullable();
    t.string('logo_path', 500);
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('universities');
};
