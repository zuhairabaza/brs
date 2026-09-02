exports.up = function(knex) {
  return knex.schema.createTable('campuses', t => {
    t.increments('id').primary();
    t.string('name_ar', 255).notNullable();
    t.string('name_en', 255).notNullable();
    t.string('code', 50).notNullable().unique();
    t.integer('university_id').unsigned().notNullable()
      .references('id').inTable('universities').onDelete('CASCADE');
    t.boolean('is_active').defaultTo(true);
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('campuses');
};