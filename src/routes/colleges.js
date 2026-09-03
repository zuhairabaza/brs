const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authorize } = require('../middleware/auth');
const { isCollegeScoped } = require('../middleware/campusScope');

router.get('/', async (req, res, next) => {
  try {
    let query = db('colleges').select('colleges.*', 'universities.name_ar as uni_name_ar')
      .join('universities', 'colleges.university_id', 'universities.id');
    if (isCollegeScoped(req)) {
      query = query.where('colleges.id', req.user.college_id);
    }
    const rows = await query;
    res.json(rows);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const row = await db('colleges').where('id', req.params.id).first();
    if (!row) return res.status(404).json({ error: 'Not found' });
    const { assertCollegeAllowed } = require('../middleware/campusScope');
    if (!assertCollegeAllowed(req, row.id)) {
      return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذه الكلية' });
    }
    res.json(row);
  } catch (e) { next(e); }
});

router.post('/', authorize('admin'), async (req, res, next) => {
  try {
    const [id] = await db('colleges').insert(req.body);
    res.json({ id, ...req.body });
  } catch (e) { next(e); }
});

router.put('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('colleges').where('id', req.params.id).update(req.body);
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (e) { next(e); }
});

router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('colleges').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

module.exports = router;
