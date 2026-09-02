const express = require('express');
const cors = require('cors');
const path = require('path');
const errorHandler = require('./middleware/errorHandler');
const auditLogger = require('./middleware/auditLogger');
const { authenticate } = require('./middleware/auth');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use('/exports', express.static(path.join(__dirname, '..', 'exports')));

// Public routes (no auth required)
app.use('/api/auth', require('./routes/auth'));

// Protected API routes
app.use('/api', authenticate, auditLogger);

app.use('/api/colleges', require('./routes/colleges'));
app.use('/api/departments', require('./routes/departments'));
app.use('/api/campuses', require('./routes/campuses'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/levels', require('./routes/levels'));
app.use('/api/curriculum-plans', require('./routes/curriculumPlans'));
app.use('/api/cohorts', require('./routes/cohorts'));
app.use('/api/instructors', require('./routes/instructors'));
app.use('/api/teaching-assistants', require('./routes/teachingAssistants'));
app.use('/api/assignments', require('./routes/assignments'));
app.use('/api/weekly-entries', require('./routes/weeklyEntries'));
app.use('/api/weekly-periods', require('./routes/weeklyPeriods'));
app.use('/api/reports', require('./routes/reports'));
app.use('/api/audit-logs', require('./routes/auditLogs'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/ta-attendance', require('./routes/taAttendance'));
app.use('/api/lecture-schedules', require('./routes/lectureSchedules'));
app.use('/api/academic-calendar', require('./routes/academicCalendar'));

app.get('/{*splat}', (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Not found' });
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.use(errorHandler);
module.exports = app;
