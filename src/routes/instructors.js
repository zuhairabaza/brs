const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authorize } = require('../middleware/auth');
const { readCampusId, writeCampusId, assertCampusAllowed } = require('../middleware/campusScope');

router.get('/', async (req, res, next) => {
  try {
    const { search } = req.query;
    const campusId = readCampusId(req);
    let query = db('instructors')
      .leftJoin('campuses', 'instructors.campus_id', 'campuses.id')
      .select('instructors.*', 'campuses.name_ar as campus_name', 'campuses.code as campus_code');
    if (search) {
      query = query.where(function() {
        this.where('instructors.first_name', 'like', `%${search}%`)
          .orWhere('instructors.last_name', 'like', `%${search}%`)
          .orWhere('instructors.email', 'like', `%${search}%`);
      });
    }
    if (campusId) query = query.where('instructors.campus_id', campusId);
    const rows = await query;
    res.json(rows);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const row = await db('instructors').where('id', req.params.id).first();
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  } catch (e) { next(e); }
});

router.post('/', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    const campus_id = writeCampusId(req);
    const [id] = await db('instructors').insert({ ...req.body, campus_id });
    res.json({ id, ...req.body, campus_id });
  } catch (e) { next(e); }
});

router.put('/:id', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    if (req.body.campus_id && !assertCampusAllowed(req, req.body.campus_id)) {
      return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع' });
    }
    await db('instructors').where('id', req.params.id).update(req.body);
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (e) { next(e); }
});

router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('instructors').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

module.exports = router;