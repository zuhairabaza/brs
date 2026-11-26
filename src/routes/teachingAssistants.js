const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authorize } = require('../middleware/auth');
const { readCampusId, writeCampusId, assertCampusAllowed } = require('../middleware/campusScope');

router.get('/', async (req, res, next) => {
  try {
    const campusId = readCampusId(req);
    let query = db('teaching_assistants')
      .leftJoin('campuses', 'teaching_assistants.campus_id', 'campuses.id')
      .select('teaching_assistants.*', 'campuses.name_ar as campus_name', 'campuses.code as campus_code');
    if (campusId) query = query.where('teaching_assistants.campus_id', campusId);
    const rows = await query;
    res.json(rows);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const row = await db('teaching_assistants').where('id', req.params.id).first();
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  } catch (e) { next(e); }
});

router.post('/', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    const campus_id = writeCampusId(req);
    const [id] = await db('teaching_assistants').insert({ ...req.body, campus_id });
    res.json({ id, ...req.body, campus_id });
  } catch (e) { next(e); }
});

router.put('/:id', authorize('admin', 'coordinator', 'dean', 'supervisor'), async (req, res, next) => {
  try {
    if (req.body.campus_id && !assertCampusAllowed(req, req.body.campus_id)) {
      return res.status(403).json({ error: 'ليس لديك صلاحية للتعامل مع هذا المجمع' });
    }
    await db('teaching_assistants').where('id', req.params.id).update(req.body);
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (e) { next(e); }
});

router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await db('teaching_assistants').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

module.exports = router;