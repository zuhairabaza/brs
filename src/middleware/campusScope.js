function readCampusId(req) {
  if (req.user && req.user.role === 'coordinator' && req.user.campus_id) {
    return Number(req.user.campus_id);
  }
  const q = req.query && req.query.campus_id;
  return q ? Number(q) : null;
}

function writeCampusId(req) {
  if (req.user && req.user.role === 'coordinator' && req.user.campus_id) {
    return Number(req.user.campus_id);
  }
  const b = req.body && req.body.campus_id;
  return b ? Number(b) : null;
}

function assertCampusAllowed(req, campusId) {
  if (req.user && req.user.role === 'coordinator' && req.user.campus_id) {
    return Number(campusId) === Number(req.user.campus_id);
  }
  return true;
}

module.exports = { readCampusId, writeCampusId, assertCampusAllowed };