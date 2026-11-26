const bcrypt = require('bcryptjs');

exports.seed = async function(knex) {
  await knex('users').del();
  const hash = await bcrypt.hash('123456', 10);
  await knex('users').insert([
    { id: 1, username: 'admin',      password_hash: hash, full_name: 'مسؤول النظام',           role: 'admin',      department_code: null, campus_id: null, college_id: null, is_active: true },
    { id: 2, username: 'cs_coord',   password_hash: hash, full_name: 'منسّق قسم علوم الحاسوب',  role: 'coordinator', department_code: 'CS', campus_id: 1, college_id: 1, is_active: true },
    { id: 3, username: 'is_coord',   password_hash: hash, full_name: 'منسّق قسم نظم المعلومات',  role: 'coordinator', department_code: 'IS', campus_id: 1, college_id: 1, is_active: true },
    { id: 4, username: 'viewer',     password_hash: hash, full_name: 'مشاهد التقارير',           role: 'viewer',     department_code: null, campus_id: null, college_id: null, is_active: true },
    { id: 5, username: 'cs_pts',     password_hash: hash, full_name: 'منسّق قسم الحاسوب - بورتسودان', role: 'coordinator', department_code: 'CS', campus_id: 2, college_id: 1, is_active: true },
    { id: 6, username: 'dean',       password_hash: hash, full_name: 'عميد كلية علوم الحاسوب',   role: 'dean',      department_code: null, campus_id: null, college_id: 1, is_active: true },
    { id: 7, username: 'supervisor', password_hash: hash, full_name: 'مشرف كلية علوم الحاسوب - الخرطوم', role: 'supervisor', department_code: null, campus_id: 1, college_id: 1, is_active: true }
  ]);
};
