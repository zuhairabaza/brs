exports.up = function(knex) {
  return knex.schema.createTable('audit_logs', t => {
    t.increments('id').primary();
    t.string('user_name', 255).defaultTo('system');
    t.string('action', 50).notNullable();
    t.string('entity_type', 100).notNullable();
    t.integer('entity_id').unsigned();
    t.json('details');
    t.timestamp('created_at').defaultTo(knex.fn.now());
  });
};
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('audit_logs');
};
