exports.seed = async function(knex) {
  await knex('instructors').del();
  await knex('instructors').insert([
    { id: 1, first_name: 'ريمون', last_name: 'شوقي', title: 'د.', email: 'raymond@albayan.edu', campus_id: 1 },
    { id: 2, first_name: 'زهير', last_name: 'اباظة', title: 'أ.', email: 'zuhair@albayan.edu', campus_id: 1 },
    { id: 3, first_name: 'محمد', last_name: 'حامد', title: 'أ.', email: 'mohamed@albayan.edu', campus_id: 1 },
    { id: 4, first_name: 'سارة', last_name: 'ال GOODMAN', title: 'د.', email: 'sara@albayan.edu', campus_id: 1 },
    { id: 5, first_name: 'أحمد', last_name: 'الرشيدي', title: 'أ.', email: 'ahmed@albayan.edu', campus_id: 1 },
    { id: 6, first_name: 'فاطمة', last_name: 'العليمي', title: 'د.', email: 'fatima@albayan.edu', campus_id: 1 },
    { id: 7, first_name: 'خالد', last_name: 'المطيري', title: 'أ.', email: 'khaled@albayan.edu', campus_id: 1 },
    { id: 8, first_name: 'نورة', last_name: 'العتيبي', title: 'د.', email: 'noura@albayan.edu', campus_id: 1 },
    { id: 9, first_name: 'هاني', last_name: 'الزين', title: 'د.', email: 'hany@albayan.edu', campus_id: 2 },
    { id: 10, first_name: 'سلمى', last_name: 'بشير', title: 'أ.', email: 'salma@albayan.edu', campus_id: 2 }
  ]);
};
