const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const { JWT_SECRET, authenticate, authorize } = require('../middleware/auth');

router.post('/login', async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'يرجى إدخال اسم المستخدم وكلمة المرور' });
    }
    const user = await db('users')
      .leftJoin('campuses', 'users.campus_id', 'campuses.id')
      .leftJoin('colleges', 'users.college_id', 'colleges.id')
      .where({ 'users.username': username, 'users.is_active': true })
      .select('users.*', 'campuses.name_ar as campus_name_ar', 'colleges.name_ar as college_name_ar')
      .first();
    if (!user) {
      return res.status(401).json({ error: 'اسم المستخدم أو كلمة المرور غير صحيحة' });
    }
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'اسم المستخدم أو كلمة المرور غير صحيحة' });
    }
    await db('users').where('id', user.id).update({ last_login: new Date() });
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role, full_name: user.full_name, department_code: user.department_code, campus_id: user.campus_id, college_id: user.college_id },
      JWT_SECRET,
      { expiresIn: '8h' }
    );
    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        full_name: user.full_name,
        role: user.role,
        department_code: user.department_code,
        campus_id: user.campus_id,
        campus_name: user.campus_name_ar || null,
        college_id: user.college_id,
        college_name: user.college_name_ar || null
      }
    });
  } catch (e) { next(e); }
});

router.get('/me', async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ error: 'غير مصرح' });
    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await db('users')
      .leftJoin('campuses', 'users.campus_id', 'campuses.id')
      .leftJoin('colleges', 'users.college_id', 'colleges.id')
      .where('users.id', decoded.id)
      .select('users.id', 'users.username', 'users.full_name', 'users.role', 'users.department_code', 'users.campus_id', 'users.college_id', 'campuses.name_ar as campus_name_ar', 'colleges.name_ar as college_name_ar')
      .first();
    if (!user) return res.status(401).json({ error: 'المستخدم غير موجود' });
    user.campus_name = user.campus_name_ar;
    user.college_name = user.college_name_ar;
    delete user.campus_name_ar;
    delete user.college_name_ar;
    res.json(user);
  } catch (e) { return res.status(401).json({ error: 'رمز الدخول منتهي الصلاحية' }); }
});

router.put('/profile', authenticate, async (req, res, next) => {
  try {
    const { full_name } = req.body;
    if (!full_name || !String(full_name).trim()) {
      return res.status(400).json({ error: 'يرجى إدخال الاسم الكامل' });
    }
    const updated = await db('users').where('id', req.user.id).update({ full_name: String(full_name).trim() });
    if (!updated) return res.status(404).json({ error: 'المستخدم غير موجود' });
    const user = await db('users').where('id', req.user.id).select('id', 'username', 'full_name', 'role', 'department_code').first();
    res.json(user);
  } catch (e) { next(e); }
});

router.put('/profile/password', authenticate, async (req, res, next) => {
  try {
    const { current_password, new_password } = req.body;
    if (!current_password || !new_password) {
      return res.status(400).json({ error: 'يرجى إدخال كلمة المرور الحالية والجديدة' });
    }
    if (String(new_password).length < 6) {
      return res.status(400).json({ error: 'كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل' });
    }
    const user = await db('users').where('id', req.user.id).first();
    if (!user) return res.status(404).json({ error: 'المستخدم غير موجود' });
    const valid = await bcrypt.compare(current_password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'كلمة المرور الحالية غير صحيحة' });
    }
    const same = await bcrypt.compare(new_password, user.password_hash);
    if (same) {
      return res.status(400).json({ error: 'كلمة المرور الجديدة يجب أن تختلف عن الحالية' });
    }
    const password_hash = await bcrypt.hash(String(new_password), 10);
    await db('users').where('id', user.id).update({ password_hash });
    res.json({ success: true });
  } catch (e) { next(e); }
});

router.get('/users', authenticate, authorize('admin'), async (req, res, next) => {
  try {
    const rows = await db('users')
      .leftJoin('campuses', 'users.campus_id', 'campuses.id')
      .leftJoin('colleges', 'users.college_id', 'colleges.id')
      .select('users.id', 'users.username', 'users.full_name', 'users.role', 'users.department_code', 'users.campus_id', 'users.college_id', 'users.is_active', 'users.last_login', 'users.created_at', 'campuses.name_ar as campus_name', 'colleges.name_ar as college_name');
    res.json(rows);
  } catch (e) { next(e); }
});

router.post('/users', authenticate, authorize('admin'), async (req, res, next) => {
  try {
    const { username, password, full_name, role, department_code, campus_id, college_id } = req.body;
    const existing = await db('users').where('username', username).first();
    if (existing) return res.status(409).json({ error: 'اسم المستخدم مستخدم بالفعل' });
    if (campus_id) {
      const cp = await db('campuses').where('id', campus_id).first();
      if (!cp) return res.status(400).json({ error: 'المجمع غير موجود' });
    }
    if (college_id) {
      const cl = await db('colleges').where('id', college_id).first();
      if (!cl) return res.status(400).json({ error: 'الكلية غير موجودة' });
    }
    const password_hash = await bcrypt.hash(password, 10);
    const [id] = await db('users').insert({ username, password_hash, full_name, role, department_code, campus_id, college_id, is_active: true });
    res.json({ id, username, full_name, role, department_code, campus_id, college_id });
  } catch (e) { next(e); }
});

router.put('/users/:id', authenticate, authorize('admin'), async (req, res, next) => {
  try {
    const { full_name, role, department_code, campus_id, college_id, is_active, password } = req.body;
    if (campus_id !== undefined && campus_id !== null) {
      const cp = await db('campuses').where('id', campus_id).first();
      if (!cp) return res.status(400).json({ error: 'المجمع غير موجود' });
    }
    if (college_id !== undefined && college_id !== null) {
      const cl = await db('colleges').where('id', college_id).first();
      if (!cl) return res.status(400).json({ error: 'الكلية غير موجودة' });
    }
    const update = { full_name, role, department_code, campus_id, college_id, is_active };
    if (password) update.password_hash = await bcrypt.hash(password, 10);
    await db('users').where('id', req.params.id).update(update);
    res.json({ id: Number(req.params.id), ...update });
  } catch (e) { next(e); }
});

router.delete('/users/:id', authenticate, authorize('admin'), async (req, res, next) => {
  try {
    await db('users').where('id', req.params.id).del();
    res.json({ deleted: true });
  } catch (e) { next(e); }
});

module.exports = router;
