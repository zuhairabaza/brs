exports.up = function(knex) {
  return knex.schema.createTable('levels', t => {
    t.increments('id').primary();
    t.integer('level_number').notNullable();
    t.string('code', 20).notNullable();
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('levels');
};
