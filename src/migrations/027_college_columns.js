exports.up = function(knex) {
  return knex.schema
    .alterTable('users', t => {
      t.integer('college_id').unsigned().nullable()
        .references('id').inTable('colleges').onDelete('SET NULL');
    })
    .raw("ALTER TABLE users MODIFY role ENUM('admin','coordinator','dean','viewer') NOT NULL DEFAULT 'viewer'");
};

exports.down = function(knex) {
  return knex.schema
    .raw("ALTER TABLE users MODIFY role ENUM('admin','coordinator','viewer') NOT NULL DEFAULT 'viewer'")
    .alterTable('users', t => t.dropColumn('college_id'));
};
