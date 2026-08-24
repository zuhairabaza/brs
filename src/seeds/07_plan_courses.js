exports.seed = async function(knex) {
  await knex('plan_courses').del();
  await knex('plan_courses').insert([
    // CS Level 2 (Plan 1)
    { plan_id: 1, course_id: 1, credits: 3, course_type: 'both' },
    { plan_id: 1, course_id: 2, credits: 3, course_type: 'both' },
    { plan_id: 1, course_id: 16, credits: 3, course_type: 'both' },
    { plan_id: 1, course_id: 23, credits: 3, course_type: 'both' },

    // CS Level 4 (Plan 2)
    { plan_id: 2, course_id: 3, credits: 3, course_type: 'both' },
    { plan_id: 2, course_id: 4, credits: 3, course_type: 'both' },
    { plan_id: 2, course_id: 5, credits: 3, course_type: 'both' },
    { plan_id: 2, course_id: 6, credits: 3, course_type: 'both' },
    { plan_id: 2, course_id: 17, credits: 3, course_type: 'both' },

    // CS Level 6 (Plan 3)
    { plan_id: 3, course_id: 7, credits: 3, course_type: 'both' },
    { plan_id: 3, course_id: 8, credits: 3, course_type: 'theory' },
    { plan_id: 3, course_id: 9, credits: 3, course_type: 'both' },
    { plan_id: 3, course_id: 10, credits: 3, course_type: 'theory' },
    { plan_id: 3, course_id: 18, credits: 3, course_type: 'theory' },

    // CS Level 8 (Plan 4)
    { plan_id: 4, course_id: 11, credits: 3, course_type: 'both' },
    { plan_id: 4, course_id: 12, credits: 3, course_type: 'both' },
    { plan_id: 4, course_id: 13, credits: 3, course_type: 'theory' },
    { plan_id: 4, course_id: 14, credits: 1, course_type: 'theory' },

    // IS Level 2 (Plan 5)
    { plan_id: 5, course_id: 1, credits: 3, course_type: 'both' },
    { plan_id: 5, course_id: 2, credits: 3, course_type: 'both' },
    { plan_id: 5, course_id: 16, credits: 3, course_type: 'both' },
    { plan_id: 5, course_id: 23, credits: 3, course_type: 'both' },

    // IS Level 4 (Plan 6)
    { plan_id: 6, course_id: 5, credits: 3, course_type: 'both' },
    { plan_id: 6, course_id: 17, credits: 3, course_type: 'both' },
    { plan_id: 6, course_id: 18, credits: 3, course_type: 'theory' },
    { plan_id: 6, course_id: 19, credits: 3, course_type: 'both' },
    { plan_id: 6, course_id: 3, credits: 3, course_type: 'both' },

    // IS Level 6 (Plan 7)
    { plan_id: 7, course_id: 20, credits: 3, course_type: 'both' },
    { plan_id: 7, course_id: 21, credits: 3, course_type: 'both' },
    { plan_id: 7, course_id: 22, credits: 3, course_type: 'theory' },
    { plan_id: 7, course_id: 8, credits: 3, course_type: 'theory' },
    { plan_id: 7, course_id: 6, credits: 3, course_type: 'both' },

    // IS Level 8 (Plan 8)
    { plan_id: 8, course_id: 13, credits: 3, course_type: 'theory' },
    { plan_id: 8, course_id: 14, credits: 1, course_type: 'theory' },
    { plan_id: 8, course_id: 11, credits: 3, course_type: 'both' },
    { plan_id: 8, course_id: 12, credits: 3, course_type: 'both' },

    // IT Level 2 (Plan 9)
    { plan_id: 9, course_id: 23, credits: 3, course_type: 'both' },
    { plan_id: 9, course_id: 1, credits: 3, course_type: 'both' },
    { plan_id: 9, course_id: 2, credits: 3, course_type: 'both' },
    { plan_id: 9, course_id: 16, credits: 3, course_type: 'both' },

    // IT Level 4 (Plan 10)
    { plan_id: 10, course_id: 24, credits: 3, course_type: 'both' },
    { plan_id: 10, course_id: 25, credits: 3, course_type: 'both' },
    { plan_id: 10, course_id: 26, credits: 3, course_type: 'both' },
    { plan_id: 10, course_id: 19, credits: 3, course_type: 'both' },

    // IT Level 6 (Plan 11)
    { plan_id: 11, course_id: 27, credits: 3, course_type: 'both' },
    { plan_id: 11, course_id: 11, credits: 3, course_type: 'both' },
    { plan_id: 11, course_id: 21, credits: 3, course_type: 'both' },
    { plan_id: 11, course_id: 8, credits: 3, course_type: 'theory' }
  ]);
};
