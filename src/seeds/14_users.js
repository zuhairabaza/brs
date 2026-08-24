const bcrypt = require('bcryptjs');

exports.seed = async function(knex) {
  await knex('users').del();
  const hash = await bcrypt.hash('123456', 10);
  await knex('users').insert([
    { id: 1, username: 'admin',      password_hash: hash, full_name: 'مسؤول النظام',           role: 'admin',      department_code: null, is_active: true },
    { id: 2, username: 'cs_coord',   password_hash: hash, full_name: 'منسّق قسم علوم الحاسوب',  role: 'coordinator', department_code: 'CS', is_active: true },
    { id: 3, username: 'is_coord',   password_hash: hash, full_name: 'منسّق قسم نظم المعلومات',  role: 'coordinator', department_code: 'IS', is_active: true },
    { id: 4, username: 'viewer',     password_hash: hash, full_name: 'مشاهد التقارير',           role: 'viewer',     department_code: null, is_active: true }
  ]);
};
