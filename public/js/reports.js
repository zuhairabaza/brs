const ReportsModule = {
  mode: 'progress',
  colleges: [],
  departments: [],
  levels: [],
  years: [],
  terms: [],
  cohorts: [],
  weeksData: null,

  async render() {
    let html = `
      <h4>توليد التقارير</h4>
      <ul class="nav nav-tabs mb-3">
        <li class="nav-item">
          <a class="nav-link ${this.mode === 'progress' ? 'active' : ''}" href="#reports" onclick="ReportsModule.switchMode('progress');return false;">تقرير سير الدراسة الأسبوعي</a>
        </li>
        <li class="nav-item">
          <a class="nav-link ${this.mode === 'attendance' ? 'active' : ''}" href="#reports" onclick="ReportsModule.switchMode('attendance');return false;">تقرير الحضور الأسبوعي</a>
        </li>
      </ul>`;

    if (this.mode === 'progress') {
      html += `
      <div class="card mb-3">
        <div class="card-body">
          <div class="row g-2">
            <div class="col-md-3">
              <label class="form-label">الكلية:</label>
              <select class="form-select" id="r-college" onchange="ReportsModule.progFilterDepts()">
                <option value="">-- اختر الكلية --</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label">القسم:</label>
              <select class="form-select" id="r-dept" onchange="ReportsModule.progFilterCohorts()">
                <option value="">-- اختر الكلية أولاً --</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label">المستوى:</label>
              <select class="form-select" id="r-level" onchange="ReportsModule.progFilterCohorts()">
                <option value="">كل المستويات</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label">الدفعة:</label>
              <select class="form-select" id="r-cohort">
                <option value="">كل الدفعات</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label">العام الدراسي:</label>
              <select class="form-select" id="r-year" onchange="ReportsModule.progOnYearChange()">
                <option value="">-- اختر العام --</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label">الفصل الدراسي:</label>
              <select class="form-select" id="r-term" onchange="ReportsModule.progOnTermChange()" disabled>
                <option value="">-- اختر العام أولاً --</option>
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label">الأسبوع (محسوب من التقويم الدراسي):</label>
              <select class="form-select" id="r-week" disabled>
                <option value="">-- اختر الفصل الدراسي أولاً --</option>
              </select>
            </div>
          </div>
          <div class="mt-3 d-flex">
            <button class="btn btn-primary me-2" onclick="ReportsModule.preview()">معاينة</button>
            <button class="btn btn-success me-2" onclick="ReportsModule.exportPDF()">تصدير PDF</button>
            <button class="btn btn-info" onclick="ReportsModule.exportDOCX()">تصدير Word</button>
          </div>
        </div>
      </div>`;
    } else {
      html += `
      <div class="card mb-3">
        <div class="card-body">
          <div class="row g-2">
            <div class="col-md-3">
              <label class="form-label">الكلية:</label>
              <select class="form-select" id="ra-college" onchange="ReportsModule.filterDepts()">
                <option value="">-- اختر الكلية --</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label">القسم:</label>
              <select class="form-select" id="ra-dept" onchange="ReportsModule.filterCohorts()">
                <option value="">-- اختر الكلية أولاً --</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label">المستوى:</label>
              <select class="form-select" id="ra-level" onchange="ReportsModule.filterCohorts()">
                <option value="">كل المستويات</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label">الدفعة:</label>
              <select class="form-select" id="ra-cohort">
                <option value="">كل الدفعات</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label">العام الدراسي:</label>
              <select class="form-select" id="ra-year" onchange="ReportsModule.loadTerms()">
                <option value="">-- اختر العام --</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label">الفصل الدراسي:</label>
              <select class="form-select" id="ra-term" onchange="ReportsModule.loadWeeks()">
                <option value="">-- اختر العام أولاً --</option>
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label">الأسبوع (محسوب من التقويم الدراسي):</label>
              <select class="form-select" id="ra-week" disabled>
                <option value="">-- اختر الفصل الدراسي أولاً --</option>
              </select>
            </div>
          </div>
          <div class="mt-3 d-flex">
            <button class="btn btn-primary me-2" onclick="ReportsModule.previewAttendance()">معاينة</button>
            <button class="btn btn-success" onclick="ReportsModule.exportPDFAttendance()">تصدير PDF</button>
          </div>
        </div>
      </div>`;
    }

    html += `<div id="report-preview" class="report-preview"></div>`;
    document.getElementById('app-content').innerHTML = html;

    if (this.mode === 'progress') await this.initProgressFilters();
    else await this.initAttendanceFilters();
  },

  switchMode(mode) {
    this.mode = mode;
    this.render();
  },

  // ===== Progress report filters =====

  async initProgressFilters() {
    try {
      const [colleges, departments, levels, years, cohorts] = await Promise.all([
        API.get('/colleges'),
        API.get('/departments'),
        API.get('/levels'),
        API.get('/academic-calendar/years'),
        API.get('/cohorts')
      ]);
      this.colleges = colleges;
      this.departments = departments;
      this.levels = levels;
      this.years = years;
      this.cohorts = cohorts;

      document.getElementById('r-college').innerHTML =
        '<option value="">-- اختر الكلية --</option>' +
        colleges.map(c => `<option value="${c.id}">${c.name_ar} (${c.code})</option>`).join('');
      document.getElementById('r-level').innerHTML =
        '<option value="">كل المستويات</option>' +
        levels.map(l => `<option value="${l.id}">المستوى ${l.level_number}</option>`).join('');
      document.getElementById('r-year').innerHTML =
        '<option value="">-- اختر العام --</option>' +
        years.map(y => `<option value="${y.id}" ${y.is_active ? 'selected' : ''}>${y.name_ar}</option>`).join('');

      const activeYear = years.find(y => y.is_active) || years[0];
      if (activeYear) await this.loadProgTerms();
    } catch (e) { alert('تعذر تحميل بيانات الفلاتر: ' + e.message); }
  },

  progFilterDepts() {
    const collegeId = document.getElementById('r-college').value;
    const deptSel = document.getElementById('r-dept');
    if (!collegeId) {
      deptSel.innerHTML = '<option value="">-- اختر الكلية أولاً --</option>';
    } else {
      const filtered = this.departments.filter(d => d.college_id == collegeId);
      deptSel.innerHTML = filtered.length
        ? '<option value="">كل الأقسام</option>' + filtered.map(d => `<option value="${d.id}">${d.name_ar} (${d.code})</option>`).join('')
        : '<option value="">-- لا توجد أقسام --</option>';
    }
    this.progFilterCohorts();
  },

  progFilterCohorts() {
    const deptSel = document.getElementById('r-dept');
    const levelSel = document.getElementById('r-level');
    const cohortSel = document.getElementById('r-cohort');
    if (!deptSel || !cohortSel) return;
    const deptId = deptSel.value;
    const levelId = levelSel.value;

    const dept = this.departments.find(d => d.id == deptId);
    let filtered = dept ? this.cohorts.filter(c => c.dept_code === dept.code) : [];
    if (levelId) {
      const lvl = this.levels.find(l => l.id == levelId);
      filtered = lvl ? filtered.filter(c => c.level_number == lvl.level_number) : [];
    }
    cohortSel.innerHTML = filtered.length
      ? '<option value="">كل الدفعات</option>' + filtered.map(c => `<option value="${c.id}">${cohortLabel(c)} (المستوى ${c.level_number})</option>`).join('')
      : '<option value="">كل الدفعات</option>';
  },

  async progOnYearChange() {
    await this.loadProgTerms();
  },

  async loadProgTerms() {
    const yearId = document.getElementById('r-year').value;
    const termSel = document.getElementById('r-term');
    const weekSel = document.getElementById('r-week');
    weekSel.innerHTML = '<option value="">-- اختر الفصل الدراسي أولاً --</option>';
    weekSel.disabled = true;
    if (!yearId) {
      termSel.innerHTML = '<option value="">-- اختر العام أولاً --</option>';
      termSel.disabled = true;
      return;
    }
    try {
      this.terms = await API.get(`/academic-calendar/terms?year_id=${yearId}`);
      termSel.disabled = false;
      termSel.innerHTML = this.terms.length
        ? '<option value="">-- اختر الفصل --</option>' + this.terms.map(t => `<option value="${t.id}">${t.name_ar} (${this.fmtDate(t.start_date)} - ${this.fmtDate(t.end_date)})</option>`).join('')
        : '<option value="">-- لا توجد فصول لهذا العام --</option>';
    } catch (e) {
      termSel.innerHTML = '<option value="">-- تعذر تحميل الفصول --</option>';
      alert('تعذر تحميل الفصول الدراسية: ' + e.message);
    }
  },

  async progOnTermChange() {
    await this.loadProgWeeks();
  },

  async loadProgWeeks() {
    const termId = document.getElementById('r-term').value;
    const weekSel = document.getElementById('r-week');
    if (!termId) {
      weekSel.innerHTML = '<option value="">-- اختر الفصل الدراسي أولاً --</option>';
      weekSel.disabled = true;
      return;
    }
    try {
      const result = await API.get(`/reports/calendar-weeks?term_id=${termId}`);
      weekSel.disabled = false;
      weekSel.innerHTML = result.weeks.length
        ? '<option value="">-- اختر الأسبوع --</option>' + result.weeks.map(w =>
            `<option value="${w.week_number}">الأسبوع ${w.week_number} من ${result.total_weeks} (${w.date_from} - ${w.date_to})</option>`
          ).join('')
        : '<option value="">-- لا توجد أسابيع لهذا الفصل --</option>';
    } catch (e) {
      weekSel.innerHTML = '<option value="">-- تعذر حساب الأسابيع --</option>';
      alert('تعذر حساب الأسابيع من التقويم الدراسي: ' + e.message + '\n(تأكد من إعادة تشغيل الخادم)');
    }
  },

  addCampusParam(p) {
    const campus = Auth.currentCampusId();
    if (campus) p.set('campus_id', String(campus));
    return p;
  },

  buildProgressQuery() {
    const collegeId = document.getElementById('r-college').value;
    const deptId = document.getElementById('r-dept').value;
    const levelId = document.getElementById('r-level').value;
    const cohortId = document.getElementById('r-cohort') ? document.getElementById('r-cohort').value : '';
    const termId = document.getElementById('r-term').value;
    const week = document.getElementById('r-week').value;

    if (!collegeId) { alert('اختر الكلية'); return null; }
    if (!deptId) { alert('اختر القسم'); return null; }
    if (!termId) { alert('اختر الفصل الدراسي'); return null; }
    if (!week) { alert('اختر الأسبوع'); return null; }

    const p = new URLSearchParams({
      college_id: collegeId,
      dept_id: deptId,
      term_id: termId,
      week
    });
    if (levelId) p.set('level_id', levelId);
    if (cohortId) p.set('cohort_id', cohortId);
    return p.toString();
  },

  renderReportPreview(html) {
    const holder = document.getElementById('report-preview');
    holder.innerHTML = '';
    const frame = document.createElement('iframe');
    frame.title = 'report-preview';
    frame.style.cssText = 'width:100%;height:85vh;border:1px solid #ddd;border-radius:8px;background:#fff;';
    holder.appendChild(frame);
    const doc = frame.contentDocument || frame.contentWindow.document;
    doc.open();
    doc.write(html);
    doc.close();
  },

  // ===== Attendance report filters =====

  async initAttendanceFilters() {
    const [colleges, departments, levels, years, cohorts] = await Promise.all([
      API.get('/colleges'),
      API.get('/departments'),
      API.get('/levels'),
      API.get('/academic-calendar/years'),
      API.get('/cohorts')
    ]);
    this.colleges = colleges;
    this.departments = departments;
    this.levels = levels;
    this.years = years;
    this.cohorts = cohorts;

    document.getElementById('ra-college').innerHTML =
      '<option value="">-- اختر الكلية --</option>' +
      colleges.map(c => `<option value="${c.id}">${c.name_ar} (${c.code})</option>`).join('');
    document.getElementById('ra-level').innerHTML =
      '<option value="">كل المستويات</option>' +
      levels.map(l => `<option value="${l.id}">المستوى ${l.level_number}</option>`).join('');
    document.getElementById('ra-year').innerHTML =
      '<option value="">-- اختر العام --</option>' +
      years.map(y => `<option value="${y.id}" ${y.is_active ? 'selected' : ''}>${y.name_ar}</option>`).join('');

    const activeYear = years.find(y => y.is_active) || years[0];
    if (activeYear) await this.loadTerms();
  },

  filterDepts() {
    const collegeId = document.getElementById('ra-college').value;
    const deptSel = document.getElementById('ra-dept');
    if (!collegeId) {
      deptSel.innerHTML = '<option value="">-- اختر الكلية أولاً --</option>';
    } else {
      const filtered = this.departments.filter(d => d.college_id == collegeId);
      deptSel.innerHTML = filtered.length
        ? '<option value="">كل الأقسام</option>' + filtered.map(d => `<option value="${d.id}">${d.name_ar} (${d.code})</option>`).join('')
        : '<option value="">-- لا توجد أقسام --</option>';
    }
    this.filterCohorts();
  },

  async loadTerms() {
    const yearId = document.getElementById('ra-year').value;
    const termSel = document.getElementById('ra-term');
    const weekSel = document.getElementById('ra-week');
    weekSel.innerHTML = '<option value="">-- اختر الفصل الدراسي أولاً --</option>';
    weekSel.disabled = true;
    this.weeksData = null;
    if (!yearId) {
      termSel.innerHTML = '<option value="">-- اختر العام أولاً --</option>';
      termSel.disabled = true;
      return;
    }
    try {
      this.terms = await API.get(`/academic-calendar/terms?year_id=${yearId}`);
      termSel.disabled = false;
      termSel.innerHTML = this.terms.length
        ? '<option value="">-- اختر الفصل --</option>' + this.terms.map(t => `<option value="${t.id}">${t.name_ar} (${this.fmtDate(t.start_date)} - ${this.fmtDate(t.end_date)})</option>`).join('')
        : '<option value="">-- لا توجد فصول لهذا العام --</option>';
    } catch (e) {
      termSel.innerHTML = '<option value="">-- تعذر تحميل الفصول --</option>';
      alert('تعذر تحميل الفصول الدراسية: ' + e.message);
    }
  },

  fmtDate(v) {
    const d = new Date(v);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  },

  async loadWeeks() {
    const termId = document.getElementById('ra-term').value;
    const weekSel = document.getElementById('ra-week');
    if (!termId) {
      weekSel.innerHTML = '<option value="">-- اختر الفصل الدراسي أولاً --</option>';
      weekSel.disabled = true;
      this.weeksData = null;
      return;
    }
    try {
      this.weeksData = await API.get(`/reports/attendance-weeks?term_id=${termId}`);
      weekSel.disabled = false;
      weekSel.innerHTML = this.weeksData.weeks.length
        ? '<option value="">-- اختر الأسبوع --</option>' + this.weeksData.weeks.map(w =>
            `<option value="${w.week_number}">الأسبوع ${w.week_number} من ${this.weeksData.total_weeks} (${w.date_from} - ${w.date_to})</option>`
          ).join('')
        : '<option value="">-- لا توجد أسابيع --</option>';
    } catch (e) {
      weekSel.innerHTML = '<option value="">-- تعذر حساب الأسابيع --</option>';
      alert('تعذر حساب الأسابيع من التقويم الدراسي: ' + e.message);
    }
  },

  filterCohorts() {
    const deptSel = document.getElementById('ra-dept');
    const levelSel = document.getElementById('ra-level');
    const cohortSel = document.getElementById('ra-cohort');
    if (!deptSel || !cohortSel) return;
    const deptId = deptSel.value;
    const levelId = levelSel.value;

    const dept = this.departments.find(d => d.id == deptId);
    let filtered = dept ? this.cohorts.filter(c => c.dept_code === dept.code) : [];
    if (levelId) {
      const lvl = this.levels.find(l => l.id == levelId);
      filtered = lvl ? filtered.filter(c => c.level_number == lvl.level_number) : [];
    }
    cohortSel.innerHTML = filtered.length
      ? '<option value="">كل الدفعات</option>' + filtered.map(c => `<option value="${c.id}">${cohortLabel(c)} (المستوى ${c.level_number})</option>`).join('')
      : '<option value="">كل الدفعات</option>';
  },

  buildAttendanceQuery() {
    const collegeId = document.getElementById('ra-college').value;
    const deptId = document.getElementById('ra-dept').value;
    const levelId = document.getElementById('ra-level').value;
    const cohortId = document.getElementById('ra-cohort') ? document.getElementById('ra-cohort').value : '';
    const termId = document.getElementById('ra-term').value;
    const week = document.getElementById('ra-week').value;

    if (!collegeId) { alert('اختر الكلية'); return null; }
    if (!deptId) { alert('اختر القسم'); return null; }
    if (!termId) { alert('اختر الفصل الدراسي'); return null; }
    if (!week) { alert('اختر الأسبوع'); return null; }

    const p = new URLSearchParams({
      college_id: collegeId,
      dept_id: deptId,
      term_id: termId,
      week
    });
    if (levelId) p.set('level_id', levelId);
    if (cohortId) p.set('cohort_id', cohortId);
    this.addCampusParam(p);
    return p.toString();
  },

  async fetchAuth(url) {
    const res = await fetch(url, {
      headers: { 'Authorization': `Bearer ${API.getToken()}` }
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'فشل توليد التقرير');
    }
    return res;
  },

  async downloadReport(url, fallbackName) {
    try {
      const res = await this.fetchAuth(url);
      const blob = await res.blob();
      const cd = res.headers.get('Content-Disposition') || '';
      const m = cd.match(/filename="?([^";]+)"?/);
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = m ? m[1] : fallbackName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(a.href);
    } catch (e) { alert(e.message); }
  },

  async previewAttendance() {
    const q = this.buildAttendanceQuery();
    if (!q) return;
    document.getElementById('report-preview').innerHTML = '<div class="text-center py-3"><em>جاري توليد التقرير...</em></div>';
    try {
      const res = await this.fetchAuth(`/api/reports/attendance-weekly/preview?${q}`);
      this.renderReportPreview(await res.text());
    } catch (e) { alert(e.message); document.getElementById('report-preview').innerHTML = ''; }
  },

  exportPDFAttendance() {
    const q = this.buildAttendanceQuery();
    if (!q) return;
    this.downloadReport(`/api/reports/attendance-weekly/pdf?${q}`, 'attendance_report.pdf');
  },

  // ===== Progress report (existing) =====

  async preview() {
    const qs = this.buildProgressQuery();
    if (!qs) return;
    document.getElementById('report-preview').innerHTML = '<div class="text-center py-3"><em>جاري توليد التقرير...</em></div>';
    try {
      const res = await this.fetchAuth(`/api/reports/weekly/preview?${qs}`);
      this.renderReportPreview(await res.text());
    } catch (e) { alert(e.message); document.getElementById('report-preview').innerHTML = ''; }
  },

  exportPDF() {
    const qs = this.buildProgressQuery();
    if (!qs) return;
    this.downloadReport(`/api/reports/weekly/pdf?${qs}`, 'weekly_report.pdf');
  },

  exportDOCX() {
    const qs = this.buildProgressQuery();
    if (!qs) return;
    this.downloadReport(`/api/reports/weekly/docx?${qs}`, 'weekly_report.docx');
  }
};
