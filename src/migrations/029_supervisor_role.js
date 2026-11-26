exports.up = function(knex) {
  return knex.schema
    .raw("ALTER TABLE users MODIFY role ENUM('admin','coordinator','dean','supervisor','viewer') NOT NULL DEFAULT 'viewer'");
};

exports.down = function(knex) {
  return knex.schema
    .raw("ALTER TABLE users MODIFY role ENUM('admin','coordinator','dean','viewer') NOT NULL DEFAULT 'viewer'");
};
