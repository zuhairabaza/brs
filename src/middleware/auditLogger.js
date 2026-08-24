const db = require('../config/database');

async function auditLogger(req, res, next) {
  const originalJson = res.json.bind(res);
  res.json = function(data) {
    if (req.method !== 'GET' && data && !data.error) {
      const entity = req.originalUrl.split('/').filter(Boolean).pop();
      db('audit_logs').insert({
        user_name: req.headers['x-user'] || 'system',
        action: req.method,
        entity_type: entity,
        entity_id: data.id || req.params.id || null,
        details: JSON.stringify({ url: req.originalUrl, body: req.body })
      }).catch(err => console.error('Audit log error:', err));
    }
    return originalJson(data);
  };
  next();
}
module.exports = auditLogger;
