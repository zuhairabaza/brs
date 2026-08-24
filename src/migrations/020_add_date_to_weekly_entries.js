exports.up = function(knex) {
  return knex.schema.alterTable('weekly_entries', t => {
    t.date('date').nullable();
  });
};
exports.down = function(knex) {
  return knex.schema.alterTable('weekly_entries', t => {
    t.dropColumn('date');
  });
};
