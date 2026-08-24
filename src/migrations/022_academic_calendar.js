exports.up = function(knex) {
  return knex.schema
    .createTable('academic_years', t => {
      t.increments('id').primary();
      t.string('name_ar', 100).notNullable();
      t.date('start_date').notNullable();
      t.date('end_date').notNullable();
      t.boolean('is_active').defaultTo(false);
      t.text('notes');
      t.timestamps(true, true);
    })
    .createTable('academic_terms', t => {
      t.increments('id').primary();
      t.integer('academic_year_id').unsigned().notNullable()
        .references('id').inTable('academic_years').onDelete('CASCADE');
      t.string('name_ar', 100).notNullable();
      t.integer('term_order').unsigned().defaultTo(1);
      t.date('start_date').notNullable();
      t.date('end_date').notNullable();
      t.date('exams_start_date');
      t.date('exams_end_date');
      t.date('makeup_exams_start_date');
      t.date('makeup_exams_end_date');
      t.date('results_date');
      t.date('registration_start');
      t.date('registration_end');
      t.boolean('is_active').defaultTo(false);
      t.text('notes');
      t.unique(['academic_year_id', 'term_order']);
      t.timestamps(true, true);
    })
    .createTable('official_holidays', t => {
      t.increments('id').primary();
      t.integer('academic_year_id').unsigned().notNullable()
        .references('id').inTable('academic_years').onDelete('CASCADE');
      t.string('name_ar', 150).notNullable();
      t.date('start_date').notNullable();
      t.date('end_date').notNullable();
      t.text('notes');
      t.timestamps(true, true);
    });
};

exports.down = function(knex) {
  return knex.schema
    .dropTableIfExists('official_holidays')
    .dropTableIfExists('academic_terms')
    .dropTableIfExists('academic_years');
};
