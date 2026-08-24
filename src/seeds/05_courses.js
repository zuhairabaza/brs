exports.seed = async function(knex) {
  await knex('courses').del();
  await knex('courses').insert([
    { id: 1,  name_ar: 'مقدمة في علوم الحاسوب', name_en: 'Introduction to Computer Science', code: 'CS101', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 2,  name_ar: 'البرمجة بلغة بايثون', name_en: 'Programming in Python', code: 'CS102', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 3,  name_ar: 'البرمجة بلغة جافا', name_en: 'Programming in Java', code: 'CS201', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 4,  name_ar: 'هياكل البيانات والخوارزميات', name_en: 'Data Structures & Algorithms', code: 'CS202', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 5,  name_ar: 'قواعد البيانات', name_en: 'Database Systems', code: 'CS301', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 6,  name_ar: 'الشبكات', name_en: 'Introduction to Computer Networks', code: 'CS302', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 7,  name_ar: 'نظم تشغيل', name_en: 'Operating Systems', code: 'CS401', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 8,  name_ar: 'هندسة البرمجيات', name_en: 'Software Engineering', code: 'CS402', theory_hours: 3, lab_hours: 0, has_lab: false },
    { id: 9,  name_ar: 'الذكاء الاصطناعي', name_en: 'Artificial Intelligence', code: 'CS403', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 10, name_ar: 'واجهات المستخدم', name_en: 'Human Computer Interaction', code: 'CS404', theory_hours: 3, lab_hours: 0, has_lab: false },
    { id: 11, name_ar: 'الأمن السيبراني', name_en: 'Cyber Security', code: 'CS501', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 12, name_ar: 'تعلم الآلة', name_en: 'Machine Learning', code: 'CS502', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 13, name_ar: 'البحث العلمي', name_en: 'Research Methods', code: 'CS503', theory_hours: 3, lab_hours: 0, has_lab: false },
    { id: 14, name_ar: 'التخرج 1', name_en: 'Senior Project 1', code: 'CS601', theory_hours: 1, lab_hours: 0, has_lab: false },
    { id: 15, name_ar: 'التخرج 2', name_en: 'Senior Project 2', code: 'CS602', theory_hours: 1, lab_hours: 0, has_lab: false },
    { id: 16, name_ar: 'مقدمة في نظم المعلومات', name_en: 'Introduction to Information Systems', code: 'IS101', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 17, name_ar: 'تحليل وتصميم النظم', name_en: 'System Analysis & Design', code: 'IS201', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 18, name_ar: 'نظم المعلومات الإدارية', name_en: 'Management Information Systems', code: 'IS301', theory_hours: 3, lab_hours: 0, has_lab: false },
    { id: 19, name_ar: 'إدارة شبكات الحاسوب', name_en: 'Network Management', code: 'IS302', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 20, name_ar: 'وسائط متعددة', name_en: 'Multimedia', code: 'IS401', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 21, name_ar: 'أمن المعلومات', name_en: 'Information Security', code: 'IS402', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 22, name_ar: 'التجارة الإلكترونية', name_en: 'E-Commerce', code: 'IS403', theory_hours: 3, lab_hours: 0, has_lab: false },
    { id: 23, name_ar: 'مقدمة في تقنية المعلومات', name_en: 'Introduction to Information Technology', code: 'IT101', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 24, name_ar: 'صيانة الحاسوب', name_en: 'Computer Maintenance', code: 'IT201', theory_hours: 2, lab_hours: 2, has_lab: true },
    { id: 25, name_ar: 'إدارة قواعد البيانات', name_en: 'Database Administration', code: 'IT301', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 26, name_ar: 'برمجة الويب', name_en: 'Web Programming', code: 'IT302', theory_hours: 3, lab_hours: 1, has_lab: true },
    { id: 27, name_ar: 'شبكات الحاسوب المتقدمة', name_en: 'Advanced Computer Networks', code: 'IT401', theory_hours: 3, lab_hours: 1, has_lab: true }
  ]);
};
