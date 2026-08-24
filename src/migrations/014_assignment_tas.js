exports.up = function(knex) {
  return knex.schema.createTable('assignment_tas', t => {
    t.increments('id').primary();
    t.integer('assignment_id').unsigned().notNullable()
      .references('id').inTable('teaching_assignments').onDelete('CASCADE');
    t.integer('ta_id').unsigned().notNullable()
      .references('id').inTable('teaching_assistants').onDelete('CASCADE');
    t.unique(['assignment_id', 'ta_id']);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('assignment_tas');
};
