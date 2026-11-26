const AttendanceModule = {
  colleges: [],
  departments: [],
  cohorts: [],
  instructors: [],
  levels: [],
  campuses: [],
  records: [],
  assignments: [],
  mode: 'records',

  async render() {
    const [colleges, departments, cohorts, instructors, levels, campuses] = await Promise.all([
      API.get('/colleges'),
      API.get('/departments'),
      API.get('/cohorts'),
      API.get('/instructors'),
      API.get('/levels'),
      API.get('/campuses').catch(() => [])
    ]);
    this.colleges = colleges;
    this.departments = departments;
    this.cohorts = cohorts;
    this.instructors = instructors;
    this.levels = levels;
    this.campuses = campuses;

    // User scope: admin sees all; other users are scoped by their campus/college/department
    const deptCode = Auth.user?.department_code || null;
    const campusId = Auth.getCampusId();
    const collegeId = Auth.getCollegeId();
    let scopedDept = null;
    if (!Auth.isAdmin() && deptCode) {
      scopedDept = departments.find(d => d.code === deptCode) || null;
    }
    this.scope = {
      isAdmin: Auth.isAdmin(),
      deptCode,
      deptId: scopedDept ? scopedDept.id : '',
      collegeId: (!Auth.isAdmin() && collegeId) ? collegeId : (scopedDept ? scopedDept.college_id : ''),
      campusId: (!Auth.isAdmin() && campusId) ? campusId : ''
    };

    // Current week info from the academic calendar
    try {
      this.currentWeekInfo = await API.get('/attendance/current-week');
    } catch (e) { this.currentWeekInfo = { found: false }; }

    const weekFrom = this.currentWeekInfo.found ? this.currentWeekInfo.week.date_from : '';
    const weekTo = this.currentWeekInfo.found ? this.currentWeekInfo.week.date_to : new Date().toISOString().split('T')[0];

    const visibleColleges = this.scope.collegeId
      ? colleges.filter(c => c.id == this.scope.collegeId)
      : colleges;
    const visibleDepts = this.scope.deptId
      ? departments.filter(d => d.id == this.scope.deptId)
      : departments;

    // Campus filter: shown as a dropdown for the admin; auto-bound for scoped users
    const showCampusFilter = Auth.isAdmin() || !this.scope.campusId;
    const campusFilterHtml = showCampusFilter
      ? `
        <div class="col-md-2 col-sm-4">
          <label class="form-label form-label-sm">المجمع:</label>
          <select class="form-select form-select-sm" id="att-campus" onchange="AttendanceModule.onCampusChange()">
            <option value="">-- المجمع --</option>
            ${campuses.filter(c => c.is_active).map(c => `<option value="${c.id}">${c.name_ar}</option>`).join('')}
          </select>
        </div>`
      : '';

    let html = `
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4>&#128100; إدارة حضور وغياب الأساتذة</h4>
        <div class="d-flex gap-2">
          <button class="btn btn-${this.mode === 'records' ? 'primary' : 'outline-primary'}" onclick="AttendanceModule.setMode('records')">
            &#128203; سجلات الحضور
          </button>
          <button class="btn btn-${this.mode === 'mark' ? 'primary' : 'outline-primary'}" onclick="AttendanceModule.setMode('mark')">
            &#9997; إدخال حضور جديد
          </button>
          <button class="btn btn-success" onclick="AttendanceModule.showAddModal()">
            &#10010; إضافة سجل
          </button>
        </div>
      </div>
      ${this.renderCurrentWeekBadge()}

      <!-- Filters -->
      <div class="card mb-3">
        <div class="card-body py-2">
          <div class="row g-2 align-items-end">
            ${campusFilterHtml}
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">الكلية:</label>
              <select class="form-select form-select-sm" id="att-college" onchange="AttendanceModule.onCollegeChange()">
                <option value="">-- الكلية --</option>
                ${visibleColleges.map(c => `<option value="${c.id}" ${this.scope.collegeId == c.id ? 'selected' : ''}>${c.name_ar}</option>`).join('')}
              </select>
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">القسم:</label>
              <select class="form-select form-select-sm" id="att-dept" onchange="AttendanceModule.onDeptChange()">
                <option value="">-- القسم --</option>
                ${visibleDepts.map(d => `<option value="${d.id}" ${this.scope.deptId == d.id ? 'selected' : ''}>${d.name_ar} (${d.code})</option>`).join('')}
              </select>
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">المستوى:</label>
              <select class="form-select form-select-sm" id="att-level" onchange="AttendanceModule.onFilterChange()">
                <option value="">-- المستوى --</option>
                ${levels.map(l => `<option value="${l.id}">${l.code} (${l.level_number})</option>`).join('')}
              </select>
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">الفصل:</label>
              <select class="form-select form-select-sm" id="att-semester" onchange="AttendanceModule.onFilterChange()">
                <option value="">-- الفصل --</option>
                <option value="1">الفصل الأول</option>
                <option value="2">الفصل الثاني</option>
                <option value="3">الفصل الصيفي</option>
              </select>
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">من تاريخ:</label>
              <input type="date" class="form-control form-control-sm" id="att-date-from" value="${weekFrom}" onchange="AttendanceModule.onFilterChange()">
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">إلى تاريخ:</label>
              <input type="date" class="form-control form-control-sm" id="att-date-to" value="${weekTo}" onchange="AttendanceModule.onFilterChange()">
            </div>
          </div>
        </div>
      </div>

      <div id="att-content"></div>`;

    document.getElementById('app-content').innerHTML = html;

    if (this.mode === 'records') {
      this.loadRecords();
    }
  },

  renderCurrentWeekBadge() {
    if (!this.currentWeekInfo || !this.currentWeekInfo.found) return '';
    const { week, term } = this.currentWeekInfo;
    return `
      <div class="alert alert-primary py-2 mb-3 d-flex align-items-center gap-2">
        <strong>&#128197; الأسبوع الحالي: ${week.week_number}</strong>
        <span>(${week.date_from} - ${week.date_to})</span>
        <span class="text-muted">| ${term ? term.name_ar : ''}</span>
      </div>`;
  },

  setMode(mode) {
    this.mode = mode;
    this.render();
  },

  onCollegeChange() {
    const collegeId = document.getElementById('att-college').value;
    const deptSel = document.getElementById('att-dept');
    if (!collegeId) {
      deptSel.innerHTML = '<option value="">-- القسم --</option>';
      this.onFilterChange();
      return;
    }
    const filtered = this.departments.filter(d => d.college_id == collegeId);
    deptSel.innerHTML = filtered.length
      ? '<option value="">-- اختر القسم --</option>' + filtered.map(d => `<option value="${d.id}">${d.name_ar} (${d.code})</option>`).join('')
      : '<option value="">-- لا توجد أقسام --</option>';
    this.onFilterChange();
  },

  onCampusChange() {
    this.onFilterChange();
  },

  onDeptChange() {
    this.onFilterChange();
  },

  getFilters() {
    return {
      campus_id: document.getElementById('att-campus')?.value || this.scope.campusId || '',
      college_id: document.getElementById('att-college')?.value || this.scope.collegeId || '',
      dept_id: document.getElementById('att-dept')?.value || this.scope.deptId || '',
      level_id: document.getElementById('att-level')?.value || '',
      semester: document.getElementById('att-semester')?.value || '',
      date_from: document.getElementById('att-date-from')?.value || '',
      date_to: document.getElementById('att-date-to')?.value || ''
    };
  },

  buildQueryParams() {
    const f = this.getFilters();
    const params = new URLSearchParams();
    if (f.campus_id) params.set('campus_id', f.campus_id);
    if (f.college_id) params.set('college_id', f.college_id);
    if (f.dept_id) params.set('dept_id', f.dept_id);
    if (f.level_id) params.set('level_id', f.level_id);
    if (f.semester) params.set('semester', f.semester);
    if (f.date_from) params.set('date_from', f.date_from);
    if (f.date_to) params.set('date_to', f.date_to);
    return params.toString();
  },

  async onFilterChange() {
    if (this.mode === 'records') {
      this.loadRecords();
    } else {
      this.loadMarkMode();
    }
  },

  async loadRecords() {
    const qs = this.buildQueryParams();
    try {
      this.records = await API.get(`/attendance${qs ? '?' + qs : ''}`);
    } catch (e) {
      this.records = [];
    }
    this.renderRecordsTable();
  },

  renderRecordsTable() {
    const el = document.getElementById('att-content');
    if (!el) return;

    if (this.records.length === 0) {
      el.innerHTML = '<div class="alert alert-info">لا توجد سجلات حضور مطابقة للفلاتر المحددة</div>';
      return;
    }

    const statusMap = {
      present: { label: 'حاضر', class: 'success', icon: '&#10004;' },
      absent: { label: 'غائب', class: 'danger', icon: '&#10008;' },
      late: { label: 'متأخر', class: 'warning', icon: '&#9200;' },
      excused: { label: 'معذور', class: 'info', icon: '&#128196;' }
    };

    let html = `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <span class="text-muted">النتائج: <strong>${this.records.length}</strong> سجل</span>
        <div>
          <button class="btn btn-sm btn-outline-danger" onclick="AttendanceModule.deleteSelected()" id="btn-delete-selected" disabled>
            &#128465; حذف المحدد
          </button>
        </div>
      </div>
      <div class="table-responsive">
        <table class="table table-bordered table-hover att-compact">
          <thead class="table-dark">
            <tr>
              <th class="center" style="width:24px">
                <input type="checkbox" class="form-check-input" id="att-select-all" onchange="AttendanceModule.toggleSelectAll()">
              </th>
              <th>التاريخ</th>
              <th>الكلية</th>
              <th>القسم</th>
              <th class="center">الم</th>
              <th>الدفعة</th>
              <th>المقرر</th>
              <th>الأستاذ</th>
              <th class="center">الحالة</th>
              <th>ملاحظات</th>
              <th class="center" style="width:60px">إجراءات</th>
            </tr>
          </thead>
          <tbody>`;

    for (const r of this.records) {
      const st = statusMap[r.status] || statusMap.present;
      const instNames = r.instructors && r.instructors.length
        ? r.instructors.map(i => `${i.title}${i.first_name} ${i.last_name}`).join(' + ')
        : '<em class="text-muted">-</em>';

      html += `
        <tr data-id="${r.id}">
          <td class="center">
            <input type="checkbox" class="form-check-input att-check" value="${r.id}">
          </td>
          <td>${r.date}</td>
          <td>${r.college_name_ar || '-'}</td>
          <td>${r.dept_name_ar || '-'}</td>
          <td class="center">${r.level_number || '-'}</td>
          <td>${cohortLabel(r)}</td>
          <td>${r.course_name_ar || r.course_name_en || '-'}</td>
          <td>${instNames}</td>
          <td class="center">
            <select class="form-select form-select-sm att-inline-status" data-id="${r.id}" onchange="AttendanceModule.inlineUpdate(${r.id}, 'status', this.value)">
              <option value="present" ${r.status === 'present' ? 'selected' : ''}>حاضر</option>
              <option value="absent" ${r.status === 'absent' ? 'selected' : ''}>غائب</option>
              <option value="late" ${r.status === 'late' ? 'selected' : ''}>متأخر</option>
              <option value="excused" ${r.status === 'excused' ? 'selected' : ''}>معذور</option>
            </select>
          </td>
          <td>
            <input type="text" class="form-control form-control-sm att-inline-notes" data-id="${r.id}"
              value="${(r.notes || '').replace(/"/g, '&quot;')}" placeholder="-"
              onchange="AttendanceModule.inlineUpdate(${r.id}, 'notes', this.value)">
          </td>
          <td class="center">
            <button class="btn btn-xs btn-outline-primary" onclick="AttendanceModule.showEditModal(${r.id})" title="تعديل">
              &#9998;
            </button>
            <button class="btn btn-xs btn-outline-danger" onclick="AttendanceModule.deleteRecord(${r.id})" title="حذف">
              &#128465;
            </button>
          </td>
        </tr>`;
    }

    html += '</tbody></table></div>';
    el.innerHTML = html;
  },

  toggleSelectAll() {
    const checked = document.getElementById('att-select-all').checked;
    document.querySelectorAll('.att-check').forEach(cb => { cb.checked = checked; });
    this.updateDeleteBtn();
  },

  updateDeleteBtn() {
    const checked = document.querySelectorAll('.att-check:checked').length;
    const btn = document.getElementById('btn-delete-selected');
    if (btn) btn.disabled = checked === 0;
  },

  async deleteSelected() {
    const ids = [...document.querySelectorAll('.att-check:checked')].map(cb => parseInt(cb.value));
    if (ids.length === 0) return;
    if (!confirm(`هل أنت متأكد من حذف ${ids.length} سجل؟`)) return;
    try {
      await API.del(`/attendance/bulk/${ids.join(',')}`);
      this.loadRecords();
    } catch (e) { alert(e.message); }
  },

  async inlineUpdate(id, field, value) {
    const data = {};
    data[field] = value;
    try {
      await API.put(`/attendance/${id}`, data);
    } catch (e) { alert(e.message); }
  },

  async deleteRecord(id) {
    if (!confirm('هل أنت متأكد من حذف سجل الحضور هذا؟')) return;
    try {
      await API.del(`/attendance/${id}`);
      this.loadRecords();
    } catch (e) { alert(e.message); }
  },

  async loadMarkMode() {
    const cohortSel = document.getElementById('att-mark-cohort');
    const dateSel = document.getElementById('att-mark-date');
    const el = document.getElementById('att-content');

    if (!cohortSel || !dateSel) {
      el.innerHTML = this.buildMarkModeUI();
      return;
    }

    const cohortId = cohortSel.value;
    const date = dateSel.value;

    if (!cohortId || !date) {
      el.innerHTML = this.buildMarkModeUI();
      return;
    }

    const cohort = this.cohorts.find(c => c.id == cohortId);

    // Fetch teaching assignments for the selected cohort (only plan courses)
    let assignments = this.assignments;
    if (!assignments.some(a => a.cohort_id == cohortId)) {
      try {
        assignments = await API.get(`/assignments?cohort_id=${cohortId}&in_plan=1`);
        this.assignments = assignments;
      } catch (e) { assignments = []; }
    }
    let filteredAssignments = assignments;
    const collegeId = document.getElementById('att-college')?.value || this.scope.collegeId || '';
    const deptId = document.getElementById('att-dept')?.value || this.scope.deptId || '';
    const campusId = document.getElementById('att-campus')?.value || this.scope.campusId || '';
    const levelId = document.getElementById('att-level')?.value;

    if (campusId) {
      filteredAssignments = filteredAssignments.filter(a => a.campus_id == campusId);
    }
    if (collegeId) {
      const deptIds = this.departments.filter(d => d.college_id == collegeId).map(d => d.id);
      filteredAssignments = filteredAssignments.filter(a => {
        const dept = this.departments.find(d => d.code === a.dept_code);
        return dept && deptIds.includes(dept.id);
      });
    }
    if (deptId) {
      const dept = this.departments.find(d => d.id == deptId);
      if (dept) filteredAssignments = filteredAssignments.filter(a => a.dept_code === dept.code);
    }

    let existing = [];
    try {
      existing = await API.get(`/attendance?date=${date}&cohort_id=${cohortId}`);
    } catch (e) { existing = []; }

    let html = this.buildMarkModeUI();

    if (filteredAssignments.length === 0) {
      html += '<div class="alert alert-info mt-2">لا توجد مقررات معيّنة تطابق الفلاتر المحددة</div>';
    } else {
      html += `
        <div class="d-flex justify-content-between align-items-center mt-3 mb-2">
          <h6>حضور الأساتذة - ${cohort ? cohort.name : ''} (${date})</h6>
          <button class="btn btn-success btn-sm" onclick="AttendanceModule.saveBulk()">
            &#128190; حفظ الكل
          </button>
        </div>
        <div class="table-responsive">
          <table class="table table-sm table-bordered table-hover">
            <thead class="table-secondary">
              <tr>
                <th class="center">#</th>
                <th>المقرر</th>
                <th>الرمز</th>
                <th>الأستاذ</th>
                <th>النمط</th>
                <th class="center">الحالة</th>
                <th class="center">Mid-term</th>
                <th class="center">Quiz</th>
                <th class="center">Seminars</th>
                <th class="center">Test</th>
                <th>ملاحظات</th>
              </tr>
            </thead>
            <tbody>`;

      for (let i = 0; i < filteredAssignments.length; i++) {
        const a = filteredAssignments[i];
        const att = existing.find(e => e.assignment_id === a.id);
        const instNames = a.instructors && a.instructors.length
          ? a.instructors.map(inst => `${inst.title}${inst.first_name} ${inst.last_name}`).join(' + ')
          : '<em class="text-muted">غير معيّن</em>';
        const modeLabel = a.teaching_mode === 'platform' ? 'منصة' : a.teaching_mode === 'online' ? 'أونلاين' : 'حضور';
        const status = att ? att.status : 'present';
        const notes = att ? (att.notes || '') : '';

        html += `
          <tr>
            <td class="center">${i + 1}</td>
            <td>${a.course_name_ar || a.course_name_en}</td>
            <td>${a.course_code}</td>
            <td>${instNames}</td>
            <td class="center">${modeLabel}</td>
            <td class="center">
              <select class="form-select form-select-sm att-status" data-aid="${a.id}" style="width:120px">
                <option value="present" ${status === 'present' ? 'selected' : ''}>حاضر</option>
                <option value="absent" ${status === 'absent' ? 'selected' : ''}>غائب</option>
                <option value="late" ${status === 'late' ? 'selected' : ''}>متأخر</option>
                <option value="excused" ${status === 'excused' ? 'selected' : ''}>معذور</option>
              </select>
            </td>
            <td class="center">
              <input type="checkbox" class="form-check-input att-midterm" data-aid="${a.id}" ${att?.has_midterm ? 'checked' : ''}>
            </td>
            <td class="center">
              <input type="checkbox" class="form-check-input att-quiz" data-aid="${a.id}" ${att?.has_quiz ? 'checked' : ''}>
            </td>
            <td class="center">
              <input type="checkbox" class="form-check-input att-seminar" data-aid="${a.id}" ${att?.has_seminar ? 'checked' : ''}>
            </td>
            <td class="center">
              <input type="checkbox" class="form-check-input att-test" data-aid="${a.id}" ${att?.has_test ? 'checked' : ''}>
            </td>
            <td>
              <input type="text" class="form-control form-control-sm att-notes" data-aid="${a.id}"
                value="${(notes || '').replace(/"/g, '&quot;')}" placeholder="ملاحظات">
            </td>
          </tr>`;
      }

      html += '</tbody></table></div>';
    }

    el.innerHTML = html;
  },

  buildMarkModeUI() {
    return `
      <div class="row g-2 mb-2">
        <div class="col-md-3">
          <label class="form-label form-label-sm">الدفعة:</label>
          <select class="form-select form-select-sm" id="att-mark-cohort" onchange="AttendanceModule.loadMarkMode()">
            <option value="">-- اختر الدفعة --</option>
            ${this.getFilteredCohorts().map(c => `<option value="${c.id}">${cohortLabel(c)}</option>`).join('')}
          </select>
        </div>
        <div class="col-md-3">
          <label class="form-label form-label-sm">التاريخ:</label>
          <input type="date" class="form-control form-control-sm" id="att-mark-date"
            value="${new Date().toISOString().split('T')[0]}" onchange="AttendanceModule.loadMarkMode()">
        </div>
      </div>`;
  },

  getFilteredCohorts() {
    let filtered = this.cohorts;

    // Restrict to user's own campus/college/department for non-admin scoped users
    if (!this.scope?.isAdmin) {
      if (this.scope?.deptCode) {
        filtered = filtered.filter(c => c.dept_code === this.scope.deptCode);
      }
      if (this.scope?.collegeId) {
        const deptCodes = this.departments.filter(d => d.college_id == this.scope.collegeId).map(d => d.code);
        filtered = filtered.filter(c => deptCodes.includes(c.dept_code));
      }
      if (this.scope?.campusId) {
        filtered = filtered.filter(c => c.campus_id == this.scope.campusId);
      }
    }

    const campusId = document.getElementById('att-campus')?.value || '';
    const collegeId = document.getElementById('att-college')?.value || '';
    const deptId = document.getElementById('att-dept')?.value || '';
    const levelId = document.getElementById('att-level')?.value || '';
    const semester = document.getElementById('att-semester')?.value || '';

    if (campusId) {
      filtered = filtered.filter(c => c.campus_id == campusId);
    }
    if (collegeId) {
      const deptCodes = this.departments.filter(d => d.college_id == collegeId).map(d => d.code);
      filtered = filtered.filter(c => deptCodes.includes(c.dept_code));
    }
    if (deptId) {
      const dept = this.departments.find(d => d.id == deptId);
      if (dept) filtered = filtered.filter(c => c.dept_code === dept.code);
    }
    if (levelId) {
      const level = this.levels.find(l => l.id == levelId);
      if (level) filtered = filtered.filter(c => c.level_number === level.level_number);
    }
    if (semester) {
      filtered = filtered.filter(c => c.semester == semester);
    }
    return filtered;
  },

  async saveBulk() {
    const dateEl = document.getElementById('att-mark-date');
    const date = dateEl ? dateEl.value : '';
    if (!date) { alert('يرجى اختيار التاريخ'); return; }

    const statusEls = document.querySelectorAll('.att-status');
    const records = [];

    statusEls.forEach(statusEl => {
      const aid = parseInt(statusEl.dataset.aid);
      const notesEl = document.querySelector(`.att-notes[data-aid="${aid}"]`);
      const midtermEl = document.querySelector(`.att-midterm[data-aid="${aid}"]`);
      const quizEl = document.querySelector(`.att-quiz[data-aid="${aid}"]`);
      const seminarEl = document.querySelector(`.att-seminar[data-aid="${aid}"]`);
      const testEl = document.querySelector(`.att-test[data-aid="${aid}"]`);
      records.push({
        assignment_id: aid,
        status: statusEl.value,
        notes: notesEl ? notesEl.value : '',
        has_midterm: midtermEl ? midtermEl.checked : false,
        has_quiz: quizEl ? quizEl.checked : false,
        has_seminar: seminarEl ? seminarEl.checked : false,
        has_test: testEl ? testEl.checked : false
      });
    });

    if (records.length === 0) { alert('لا توجد سجلات للحفظ'); return; }

    try {
      const res = await API.post('/attendance/bulk', { records, date });
      alert(`تم حفظ ${res.saved} سجل حضور`);
    } catch (e) { alert(e.message); }
  },

  showAddModal() {
    const today = new Date().toISOString().split('T')[0];

    const isAdmin = Auth.isAdmin();
    const scopedCampusId = this.scope.campusId;
    const scopedCollegeId = this.scope.collegeId;
    const scopedDeptCode = this.scope.deptCode;
    const scopedCampus = this.campuses.find(c => c.id == scopedCampusId);
    const scopedCollege = this.colleges.find(c => c.id == scopedCollegeId);
    const scopedDept = this.departments.find(d => d.code === scopedDeptCode);

    // Admin: full dropdowns for campus/college.
    // Other users: fixed to their own campus/college (read-only), only the dept is selectable.
    const campusFieldHtml = isAdmin
      ? `
        <select class="form-select" id="att-add-campus" onchange="AttendanceModule.onAddFilterChange()">
          <option value="">-- المجمع --</option>
          ${this.campuses.filter(c => c.is_active).map(c => `<option value="${c.id}">${c.name_ar}</option>`).join('')}
        </select>`
      : `
        <input type="hidden" id="att-add-campus" value="${scopedCampusId || ''}">
        <input type="text" class="form-control" value="${scopedCampus ? scopedCampus.name_ar : ''}" readonly>`;

    const collegeFieldHtml = isAdmin
      ? `
        <select class="form-select" id="att-add-college" onchange="AttendanceModule.onAddFilterChange()">
          <option value="">-- الكلية --</option>
          ${this.colleges.map(c => `<option value="${c.id}">${c.name_ar}</option>`).join('')}
        </select>`
      : `
        <input type="hidden" id="att-add-college" value="${scopedCollegeId || ''}">
        <input type="text" class="form-control" value="${scopedCollege ? scopedCollege.name_ar : ''}" readonly>`;

    // Department selector: fixed for a scoped department user, otherwise a selectable list.
    const deptFieldHtml = !isAdmin && scopedDeptCode && scopedDept
      ? `
        <input type="hidden" id="att-add-dept" value="${scopedDept.id}">
        <input type="text" class="form-control" value="${scopedDept.name_ar} (${scopedDept.code})" readonly>`
      : `
        <select class="form-select" id="att-add-dept" onchange="AttendanceModule.onAddFilterChange()">
          <option value="">-- القسم --</option>
        </select>`;

    const modal = document.createElement('div');
    modal.id = 'att-add-modal';
    modal.className = 'modal show d-block';
    modal.style.cssText = 'background:rgba(0,0,0,0.5)';
    modal.innerHTML = `
      <div class="modal-dialog modal-lg">
        <div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header">
            <h5 class="modal-title">&#10010; إضافة سجل حضور جديد</h5>
            <button type="button" class="btn-close" onclick="AttendanceModule.closeAddModal()"></button>
          </div>
          <div class="modal-body">
            <div class="row g-2 mb-3">
              <div class="col-md-4">
                <label class="form-label">المجمع:</label>
                ${campusFieldHtml}
              </div>
              <div class="col-md-4">
                <label class="form-label">الكلية:</label>
                ${collegeFieldHtml}
              </div>
              <div class="col-md-4">
                <label class="form-label">القسم:</label>
                ${deptFieldHtml}
              </div>
            </div>
            <div class="row g-2 mb-3">
              <div class="col-md-6">
                <label class="form-label">الدفعة:</label>
                <select class="form-select" id="att-add-cohort" onchange="AttendanceModule.loadAddAssignments()">
                  <option value="">-- اختر الدفعة --</option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label">التاريخ:</label>
                <input type="date" class="form-control" id="att-add-date" value="${today}">
              </div>
            </div>
            <div class="mb-3">
              <label class="form-label">المقرر / التعيين:</label>
              <select class="form-select" id="att-add-assignment">
                <option value="">-- اختر الدفعة أولاً --</option>
              </select>
            </div>
            <div class="row g-2">
              <div class="col-md-6">
                <label class="form-label">الحالة:</label>
                <select class="form-select" id="att-add-status">
                  <option value="present">حاضر</option>
                  <option value="absent">غائب</option>
                  <option value="late">متأخر</option>
                  <option value="excused">معذور</option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label">ملاحظات:</label>
                <input type="text" class="form-control" id="att-add-notes" placeholder="ملاحظات">
              </div>
            </div>
            <div class="row g-2 mt-2">
              <div class="col-md-3">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="att-add-midterm">
                  <label class="form-check-label" for="att-add-midterm">Mid-term</label>
                </div>
              </div>
              <div class="col-md-3">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="att-add-quiz">
                  <label class="form-check-label" for="att-add-quiz">Quiz</label>
                </div>
              </div>
              <div class="col-md-3">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="att-add-seminar">
                  <label class="form-check-label" for="att-add-seminar">Seminars</label>
                </div>
              </div>
              <div class="col-md-3">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="att-add-test">
                  <label class="form-check-label" for="att-add-test">Test</label>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="AttendanceModule.closeAddModal()">إلغاء</button>
            <button class="btn btn-primary" onclick="AttendanceModule.saveAdd()">حفظ</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);

    this.updateAddModalDepts();
    this.updateAddModalCohorts();
  },

  onAddFilterChange() {
    this.updateAddModalDepts();
    this.updateAddModalCohorts();
  },

  updateAddModalDepts() {
    const collegeId = document.getElementById('att-add-college')?.value || '';
    const deptSel = document.getElementById('att-add-dept');
    if (!deptSel) return;
    // A fixed dept (scoped department user) is rendered as a read-only input, not a select.
    if (deptSel.tagName !== 'SELECT') return;
    if (!collegeId) {
      deptSel.innerHTML = '<option value="">-- القسم --</option>';
      return;
    }
    const filtered = this.departments.filter(d => d.college_id == collegeId);
    deptSel.innerHTML = filtered.length
      ? '<option value="">-- اختر القسم --</option>' + filtered.map(d => `<option value="${d.id}">${d.name_ar} (${d.code})</option>`).join('')
      : '<option value="">-- لا توجد أقسام --</option>';
  },

  updateAddModalCohorts() {
    const campusId = document.getElementById('att-add-campus')?.value || this.scope.campusId || '';
    const collegeId = document.getElementById('att-add-college')?.value || this.scope.collegeId || '';
    const deptId = document.getElementById('att-add-dept')?.value || '';
    const cohortSel = document.getElementById('att-add-cohort');
    if (!cohortSel) return;

    let filtered = this.cohorts;
    if (!this.scope.isAdmin) {
      if (this.scope.deptCode) {
        filtered = filtered.filter(c => c.dept_code === this.scope.deptCode);
      }
      if (this.scope.campusId) {
        filtered = filtered.filter(c => c.campus_id == this.scope.campusId);
      }
    }
    if (campusId) {
      filtered = filtered.filter(c => c.campus_id == campusId);
    }
    if (collegeId) {
      const deptCodes = this.departments.filter(d => d.college_id == collegeId).map(d => d.code);
      filtered = filtered.filter(c => deptCodes.includes(c.dept_code));
    }
    if (deptId) {
      const dept = this.departments.find(d => d.id == deptId);
      if (dept) filtered = filtered.filter(c => c.dept_code === dept.code);
    }

    cohortSel.innerHTML = filtered.length
      ? '<option value="">-- اختر الدفعة --</option>' + filtered.map(c => `<option value="${c.id}">${cohortLabel(c)}</option>`).join('')
      : '<option value="">-- لا توجد دفعات --</option>';
  },

  async loadAddAssignments() {
    const cohortId = document.getElementById('att-add-cohort')?.value;
    const sel = document.getElementById('att-add-assignment');
    if (!cohortId) {
      sel.innerHTML = '<option value="">-- اختر الدفعة أولاً --</option>';
      return;
    }
    try {
      // Only courses present in the cohort's curriculum plan
      const assignments = await API.get(`/assignments?cohort_id=${cohortId}&in_plan=1`);
      this.assignments = assignments;
      sel.innerHTML = assignments.length
        ? '<option value="">-- اختر المقرر --</option>' +
          assignments.map(a => {
            const instNames = a.instructors && a.instructors.length
              ? a.instructors.map(i => `${i.title}${i.first_name} ${i.last_name}`).join(', ')
              : 'غير معيّن';
            return `<option value="${a.id}">${a.course_name_ar || a.course_name_en} (${a.course_code}) - ${instNames}</option>`;
          }).join('')
        : '<option value="">-- لا توجد مقررات --</option>';
    } catch (e) {
      sel.innerHTML = '<option value="">-- خطأ في التحميل --</option>';
    }
  },

  async saveAdd() {
    const assignmentId = document.getElementById('att-add-assignment')?.value;
    const date = document.getElementById('att-add-date')?.value;
    const status = document.getElementById('att-add-status')?.value;
    const notes = document.getElementById('att-add-notes')?.value;

    if (!assignmentId || !date) {
      alert('يرجى اختيار المقرر والتاريخ');
      return;
    }

    try {
      await API.post('/attendance', {
        assignment_id: parseInt(assignmentId),
        date,
        status,
        notes: notes || '',
        has_midterm: document.getElementById('att-add-midterm')?.checked || false,
        has_quiz: document.getElementById('att-add-quiz')?.checked || false,
        has_seminar: document.getElementById('att-add-seminar')?.checked || false,
        has_test: document.getElementById('att-add-test')?.checked || false
      });
      this.closeAddModal();
      if (this.mode === 'records') this.loadRecords();
      else this.loadMarkMode();
    } catch (e) { alert(e.message); }
  },

  closeAddModal() {
    const modal = document.getElementById('att-add-modal');
    if (modal) modal.remove();
  },

  showEditModal(id) {
    const record = this.records.find(r => r.id === id);
    if (!record) return;

    const modal = document.createElement('div');
    modal.id = 'att-edit-modal';
    modal.className = 'modal show d-block';
    modal.style.cssText = 'background:rgba(0,0,0,0.5)';
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header">
            <h5 class="modal-title">&#9998; تعديل سجل الحضور</h5>
            <button type="button" class="btn-close" onclick="AttendanceModule.closeEditModal()"></button>
          </div>
          <div class="modal-body">
            <div class="mb-2"><strong>المقرر:</strong> ${record.course_name_ar || record.course_name_en || '-'}</div>
            <div class="mb-2"><strong>الدفعة:</strong> ${cohortLabel(record)}</div>
            <hr>
            <div class="mb-3">
              <label class="form-label">التاريخ:</label>
              <input type="date" class="form-control" id="att-edit-date" value="${record.date}">
            </div>
            <div class="mb-3">
              <label class="form-label">الحالة:</label>
              <select class="form-select" id="att-edit-status">
                <option value="present" ${record.status === 'present' ? 'selected' : ''}>حاضر</option>
                <option value="absent" ${record.status === 'absent' ? 'selected' : ''}>غائب</option>
                <option value="late" ${record.status === 'late' ? 'selected' : ''}>متأخر</option>
                <option value="excused" ${record.status === 'excused' ? 'selected' : ''}>معذور</option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">ملاحظات:</label>
              <input type="text" class="form-control" id="att-edit-notes" value="${(record.notes || '').replace(/"/g, '&quot;')}">
            </div>
            <div class="row g-2">
              <div class="col-md-3">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="att-edit-midterm" ${record.has_midterm ? 'checked' : ''}>
                  <label class="form-check-label" for="att-edit-midterm">Mid-term</label>
                </div>
              </div>
              <div class="col-md-3">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="att-edit-quiz" ${record.has_quiz ? 'checked' : ''}>
                  <label class="form-check-label" for="att-edit-quiz">Quiz</label>
                </div>
              </div>
              <div class="col-md-3">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="att-edit-seminar" ${record.has_seminar ? 'checked' : ''}>
                  <label class="form-check-label" for="att-edit-seminar">Seminars</label>
                </div>
              </div>
              <div class="col-md-3">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="att-edit-test" ${record.has_test ? 'checked' : ''}>
                  <label class="form-check-label" for="att-edit-test">Test</label>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="AttendanceModule.closeEditModal()">إلغاء</button>
            <button class="btn btn-primary" onclick="AttendanceModule.saveEdit(${id})">تحديث</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);
  },

  async saveEdit(id) {
    const data = {
      date: document.getElementById('att-edit-date')?.value,
      status: document.getElementById('att-edit-status')?.value,
      notes: document.getElementById('att-edit-notes')?.value || '',
      has_midterm: document.getElementById('att-edit-midterm')?.checked || false,
      has_quiz: document.getElementById('att-edit-quiz')?.checked || false,
      has_seminar: document.getElementById('att-edit-seminar')?.checked || false,
      has_test: document.getElementById('att-edit-test')?.checked || false
    };

    if (!data.date) { alert('يرجى إدخال التاريخ'); return; }

    try {
      await API.put(`/attendance/${id}`, data);
      this.closeEditModal();
      this.loadRecords();
    } catch (e) { alert(e.message); }
  },

  closeEditModal() {
    const modal = document.getElementById('att-edit-modal');
    if (modal) modal.remove();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  document.addEventListener('change', (e) => {
    if (e.target.classList.contains('att-check')) {
      AttendanceModule.updateDeleteBtn();
    }
  });
});
