const express = require('express');
const router = express.Router();
const path = require('path');
const reportService = require('../services/reportService');
const exportService = require('../services/exportService');
const db = require('../config/database');
const { isCollegeScoped, isCampusRestricted } = require('../middleware/campusScope');

function resolveCampus(req) {
  if (isCampusRestricted(req)) {
    return Number(req.user.campus_id);
  }
  return req.query.campus_id ? Number(req.query.campus_id) : null;
}

function resolveCollege(req) {
  if (isCollegeScoped(req)) {
    return Number(req.user.college_id);
  }
  return req.query.college_id ? Number(req.query.college_id) : null;
}

function parseProgressFilters(query, campus_id, college_id) {
  const num = v => (v ? Number(v) : null);
  return {
    college_id: college_id || num(query.college_id),
    dept_id: num(query.dept_id),
    level_id: num(query.level_id),
    cohort_id: num(query.cohort_id),
    term_id: num(query.term_id),
    week_number: num(query.week),
    campus_id
  };
}

// Weeks computed from the academic calendar (terms)
router.get('/calendar-weeks', async (req, res, next) => {
  try {
    const { term_id } = req.query;
    if (!term_id) return res.status(400).json({ error: 'term_id is required' });
    const result = await reportService.getTermWeeks(term_id);
    res.json(result);
  } catch (e) { next(e); }
});

router.get('/weekly', async (req, res, next) => {
  try {
    const report = await reportService.generateWeeklyReport(parseProgressFilters(req.query, resolveCampus(req), resolveCollege(req)));
    res.json(report);
  } catch (e) { next(e); }
});

router.get('/weekly/pdf', async (req, res, next) => {
  try {
    const filters = parseProgressFilters(req.query, resolveCampus(req), resolveCollege(req));
    const report = await reportService.generateWeeklyReport(filters);
    const suffix = filters.cohort_id ? `_cohort${filters.cohort_id}` : '';
    const filename = `report_week_${report.period.week_number}${suffix}.pdf`;
    const outputPath = path.join(__dirname, '..', '..', 'exports', filename);
    await exportService.generatePDF(report, outputPath);
    res.download(outputPath, filename);
  } catch (e) { next(e); }
});

router.get('/weekly/docx', async (req, res, next) => {
  try {
    const filters = parseProgressFilters(req.query, resolveCampus(req), resolveCollege(req));
    const report = await reportService.generateWeeklyReport(filters);
    const suffix = filters.cohort_id ? `_cohort${filters.cohort_id}` : '';
    const filename = `report_week_${report.period.week_number}${suffix}.docx`;
    const outputPath = path.join(__dirname, '..', '..', 'exports', filename);
    await exportService.generateDOCX(report, outputPath);
    res.download(outputPath, filename);
  } catch (e) { next(e); }
});

router.get('/weekly/preview', async (req, res, next) => {
  try {
    const report = await reportService.generateWeeklyReport(parseProgressFilters(req.query, resolveCampus(req), resolveCollege(req)));
    const handlebars = require('handlebars');
    const fs = require('fs');
    const templatePath = path.join(__dirname, '..', 'templates', 'report.hbs');
    const source = fs.readFileSync(templatePath, 'utf8');
    const template = handlebars.compile(source);
    const html = template(report);
    res.send(html);
  } catch (e) { next(e); }
});

// ===== Weekly Attendance Report (weeks computed from academic calendar) =====

router.get('/attendance-weeks', async (req, res, next) => {
  try {
    const { term_id } = req.query;
    if (!term_id) return res.status(400).json({ error: 'term_id is required' });
    const result = await reportService.getTermWeeks(term_id);
    res.json(result);
  } catch (e) { next(e); }
});

function parseAttendanceFilters(query, campus_id, college_id) {
  const num = v => (v ? Number(v) : null);
  return {
    college_id: college_id || num(query.college_id),
    dept_id: num(query.dept_id),
    level_id: num(query.level_id),
    cohort_id: num(query.cohort_id),
    term_id: num(query.term_id),
    week_number: num(query.week),
    campus_id
  };
}

router.get('/attendance-weekly', async (req, res, next) => {
  try {
    const report = await reportService.generateAttendanceWeeklyReport(parseAttendanceFilters(req.query, resolveCampus(req), resolveCollege(req)));
    res.json(report);
  } catch (e) { next(e); }
});

router.get('/attendance-weekly/preview', async (req, res, next) => {
  try {
    const report = await reportService.generateAttendanceWeeklyReport(parseAttendanceFilters(req.query, resolveCampus(req), resolveCollege(req)));
    const handlebars = require('handlebars');
    const fs = require('fs');
    const templatePath = path.join(__dirname, '..', 'templates', 'attendance-report.hbs');
    const source = fs.readFileSync(templatePath, 'utf8');
    const template = handlebars.compile(source);
    res.send(template(report));
  } catch (e) { next(e); }
});

router.get('/attendance-weekly/pdf', async (req, res, next) => {
  try {
    const filters = parseAttendanceFilters(req.query, resolveCampus(req), resolveCollege(req));
    const report = await reportService.generateAttendanceWeeklyReport(filters);
    const cohortPart = filters.cohort_id ? `cohort${filters.cohort_id}_` : '';
    const filename = `attendance_report_${cohortPart}term${filters.term_id}_w${filters.week_number}.pdf`;
    const outputPath = path.join(__dirname, '..', '..', 'exports', filename);
    await exportService.generatePDF(report, outputPath, 'attendance-report');
    res.download(outputPath, filename);
  } catch (e) { next(e); }
});

module.exports = router;
