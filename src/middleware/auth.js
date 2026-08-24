const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'brs_secret_key_2024';

function authenticate(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'غير مصرح - يرجى تسجيل الدخول' });
  }
  try {
    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'رمز الدخول منتهي الصلاحية' });
  }
}

function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'غير مصرح' });
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'ليس لديك صلاحية لتنفيذ هذا الإجراء' });
    }
    next();
  };
}

function coordinatorOrAbove(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'غير مصرح' });
  if (req.user.role === 'viewer') {
    return res.status(403).json({ error: 'ليس لديك صلاحية لتنفيذ هذا الإجراء' });
  }
  next();
}

module.exports = { authenticate, authorize, coordinatorOrAbove, JWT_SECRET };
