function isCampusRestricted(req) {
  return req.user && req.user.role === 'coordinator' && req.user.campus_id;
}

function readCampusId(req) {
  if (isCampusRestricted(req)) {
    return Number(req.user.campus_id);
  }
  const q = req.query && req.query.campus_id;
  return q ? Number(q) : null;
}

function writeCampusId(req) {
  if (isCampusRestricted(req)) {
    return Number(req.user.campus_id);
  }
  const b = req.body && req.body.campus_id;
  return b ? Number(b) : null;
}

function assertCampusAllowed(req, campusId) {
  if (isCampusRestricted(req)) {
    return Number(campusId) === Number(req.user.campus_id);
  }
  return true;
}

// A user is college-scoped when their assigned role is restricted to a single
// college. Coordinators and deans must only ever see data of their own college.
function isCollegeScoped(req) {
  return req.user && (req.user.role === 'coordinator' || req.user.role === 'dean') && req.user.college_id;
}

// Resolve the college the current user is allowed to work with.
// - coordinator / dean: always their own college (ignores the query param)
// - admin / viewer: unrestricted, uses the optional query param
function readCollegeId(req) {
  if (isCollegeScoped(req)) {
    return Number(req.user.college_id);
  }
  const q = req.query && req.query.college_id;
  return q ? Number(q) : null;
}

// Verify that a given college belongs to the current user's scope.
function assertCollegeAllowed(req, collegeId) {
  if (isCollegeScoped(req)) {
    return Number(collegeId) === Number(req.user.college_id);
  }
  return true;
}

module.exports = {
  readCampusId,
  writeCampusId,
  assertCampusAllowed,
  isCampusRestricted,
  isCollegeScoped,
  readCollegeId,
  assertCollegeAllowed
};
