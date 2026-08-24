exports.seed = async function(knex) {
  await knex('instructors').del();
  await knex('instructors').insert([
    { id: 1, first_name: 'ريمون', last_name: 'شوقي', title: 'د.', email: 'raymond@albayan.edu' },
    { id: 2, first_name: 'زهير', last_name: 'اباظة', title: 'أ.', email: 'zuhair@albayan.edu' },
    { id: 3, first_name: 'محمد', last_name: 'حامد', title: 'أ.', email: 'mohamed@albayan.edu' },
    { id: 4, first_name: 'سارة', last_name: 'ال GOODMAN', title: 'د.', email: 'sara@albayan.edu' },
    { id: 5, first_name: 'أحمد', last_name: 'الرشيدي', title: 'أ.', email: 'ahmed@albayan.edu' },
    { id: 6, first_name: 'فاطمة', last_name: 'العليمي', title: 'د.', email: 'fatima@albayan.edu' },
    { id: 7, first_name: 'خالد', last_name: 'المطيري', title: 'أ.', email: 'khaled@albayan.edu' },
    { id: 8, first_name: 'نورة', last_name: 'العتيبي', title: 'د.', email: 'noura@albayan.edu' }
  ]);
};
