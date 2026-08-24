exports.up = function(knex) {
  return knex.schema.createTable('teaching_assistants', t => {
    t.increments('id').primary();
    t.string('first_name', 255).notNullable();
    t.string('last_name', 255).notNullable();
    t.string('email', 255);
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('teaching_assistants');
};
