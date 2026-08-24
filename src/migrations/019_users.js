exports.up = function(knex) {
  return knex.schema.createTable('users', t => {
    t.increments('id').primary();
    t.string('username', 100).notNullable().unique();
    t.string('password_hash', 255).notNullable();
    t.string('full_name', 255).notNullable();
    t.enum('role', ['admin', 'coordinator', 'viewer']).notNullable().defaultTo('viewer');
    t.string('department_code', 50);
    t.boolean('is_active').defaultTo(true);
    t.timestamp('last_login');
    t.timestamps(true, true);
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('users');
};
