const express = require('express');
const router = express.Router();
const db = require('../config/database');

router.get('/', async (req, res, next) => {
  try {
    const { action, entity_type } = req.query;
    let query = db('audit_logs');
    if (action) query = query.where('action', action);
    if (entity_type) query = query.where('entity_type', entity_type);
    const rows = await query.orderBy('created_at', 'desc').limit(500);
    res.json(rows);
  } catch (e) { next(e); }
});

module.exports = router;
