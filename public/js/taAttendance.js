const TaAttendanceModule = {
  colleges: [],
  departments: [],
  cohorts: [],
  levels: [],
  campuses: [],
  records: [],
  assignments: [],
  mode: 'records',

  async render() {
    const [colleges, departments, cohorts, levels, campuses] = await Promise.all([
      API.get('/colleges'),
      API.get('/departments'),
      API.get('/cohorts'),
      API.get('/levels'),
      API.get('/campuses').catch(() => [])
    ]);
    this.colleges = colleges;
    this.departments = departments;
    this.cohorts = cohorts;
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
      this.currentWeekInfo = await API.get('/ta-attendance/current-week');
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
          <select class="form-select form-select-sm" id="tat-campus" onchange="TaAttendanceModule.onCampusChange()">
            <option value="">-- المجمع --</option>
            ${campuses.filter(c => c.is_active).map(c => `<option value="${c.id}">${c.name_ar}</option>`).join('')}
          </select>
        </div>`
      : '';

    let html = `
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4>&#128101; إدارة حضور وغياب مساعدي التدريس</h4>
        <div class="d-flex gap-2">
          <button class="btn btn-${this.mode === 'records' ? 'primary' : 'outline-primary'}" onclick="TaAttendanceModule.setMode('records')">
            &#128203; سجلات الحضور
          </button>
          <button class="btn btn-${this.mode === 'mark' ? 'primary' : 'outline-primary'}" onclick="TaAttendanceModule.setMode('mark')">
            &#9997; إدخال حضور جديد
          </button>
          <button class="btn btn-success" onclick="TaAttendanceModule.showAddModal()">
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
              <select class="form-select form-select-sm" id="tat-college" onchange="TaAttendanceModule.onCollegeChange()">
                <option value="">-- الكلية --</option>
                ${visibleColleges.map(c => `<option value="${c.id}" ${this.scope.collegeId == c.id ? 'selected' : ''}>${c.name_ar}</option>`).join('')}
              </select>
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">القسم:</label>
              <select class="form-select form-select-sm" id="tat-dept" onchange="TaAttendanceModule.onDeptChange()">
                <option value="">-- القسم --</option>
                ${visibleDepts.map(d => `<option value="${d.id}" ${this.scope.deptId == d.id ? 'selected' : ''}>${d.name_ar} (${d.code})</option>`).join('')}
              </select>
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">المستوى:</label>
              <select class="form-select form-select-sm" id="tat-level" onchange="TaAttendanceModule.onFilterChange()">
                <option value="">-- المستوى --</option>
                ${levels.map(l => `<option value="${l.id}">${l.code} (${l.level_number})</option>`).join('')}
              </select>
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">الفصل:</label>
              <select class="form-select form-select-sm" id="tat-semester" onchange="TaAttendanceModule.onFilterChange()">
                <option value="">-- الفصل --</option>
                <option value="1">الفصل الأول</option>
                <option value="2">الفصل الثاني</option>
                <option value="3">الفصل الصيفي</option>
              </select>
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">من تاريخ:</label>
              <input type="date" class="form-control form-control-sm" id="tat-date-from" value="${weekFrom}" onchange="TaAttendanceModule.onFilterChange()">
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">إلى تاريخ:</label>
              <input type="date" class="form-control form-control-sm" id="tat-date-to" value="${weekTo}" onchange="TaAttendanceModule.onFilterChange()">
            </div>
          </div>
        </div>
      </div>

      <div id="tat-content"></div>`;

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
    const collegeId = document.getElementById('tat-college').value;
    const deptSel = document.getElementById('tat-dept');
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
      campus_id: document.getElementById('tat-campus')?.value || this.scope.campusId || '',
      college_id: document.getElementById('tat-college')?.value || this.scope.collegeId || '',
      dept_id: document.getElementById('tat-dept')?.value || this.scope.deptId || '',
      level_id: document.getElementById('tat-level')?.value || '',
      semester: document.getElementById('tat-semester')?.value || '',
      date_from: document.getElementById('tat-date-from')?.value || '',
      date_to: document.getElementById('tat-date-to')?.value || ''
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
      this.records = await API.get(`/ta-attendance${qs ? '?' + qs : ''}`);
    } catch (e) {
      this.records = [];
    }
    this.renderRecordsTable();
  },

  renderRecordsTable() {
    const el = document.getElementById('tat-content');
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
          <button class="btn btn-sm btn-outline-danger" onclick="TaAttendanceModule.deleteSelected()" id="btn-tat-delete-selected" disabled>
            &#128465; حذف المحدد
          </button>
        </div>
      </div>
      <div class="table-responsive">
        <table class="table table-bordered table-hover att-compact">
          <thead class="table-dark">
            <tr>
              <th class="center" style="width:24px">
                <input type="checkbox" class="form-check-input" id="tat-select-all" onchange="TaAttendanceModule.toggleSelectAll()">
              </th>
              <th>التاريخ</th>
              <th>الكلية</th>
              <th>القسم</th>
              <th class="center">الم</th>
              <th>الدفعة</th>
              <th>المقرر</th>
              <th>المساعد</th>
              <th class="center">الحالة</th>
              <th>ملاحظات</th>
              <th class="center" style="width:60px">إجراءات</th>
            </tr>
          </thead>
          <tbody>`;

    for (const r of this.records) {
      const st = statusMap[r.status] || statusMap.present;
      const taNames = r.tas && r.tas.length
        ? r.tas.map(ta => `${ta.first_name} ${ta.last_name}`).join(' + ')
        : '<em class="text-muted">-</em>';

      html += `
        <tr data-id="${r.id}">
          <td class="center">
            <input type="checkbox" class="form-check-input tat-check" value="${r.id}">
          </td>
          <td>${r.date}</td>
          <td>${r.college_name_ar || '-'}</td>
          <td>${r.dept_name_ar || '-'}</td>
          <td class="center">${r.level_number || '-'}</td>
          <td>${cohortLabel(r)}</td>
          <td>${r.course_name_ar || r.course_name_en || '-'}</td>
          <td>${taNames}</td>
          <td class="center">
            <select class="form-select form-select-sm tat-inline-status" data-id="${r.id}" onchange="TaAttendanceModule.inlineUpdate(${r.id}, 'status', this.value)">
              <option value="present" ${r.status === 'present' ? 'selected' : ''}>حاضر</option>
              <option value="absent" ${r.status === 'absent' ? 'selected' : ''}>غائب</option>
              <option value="late" ${r.status === 'late' ? 'selected' : ''}>متأخر</option>
              <option value="excused" ${r.status === 'excused' ? 'selected' : ''}>معذور</option>
            </select>
          </td>
          <td>
            <input type="text" class="form-control form-control-sm tat-inline-notes" data-id="${r.id}"
              value="${(r.notes || '').replace(/"/g, '&quot;')}" placeholder="-"
              onchange="TaAttendanceModule.inlineUpdate(${r.id}, 'notes', this.value)">
          </td>
          <td class="center">
            <button class="btn btn-xs btn-outline-primary" onclick="TaAttendanceModule.showEditModal(${r.id})" title="تعديل">
              &#9998;
            </button>
            <button class="btn btn-xs btn-outline-danger" onclick="TaAttendanceModule.deleteRecord(${r.id})" title="حذف">
              &#128465;
            </button>
          </td>
        </tr>`;
    }

    html += '</tbody></table></div>';
    el.innerHTML = html;
  },

  toggleSelectAll() {
    const checked = document.getElementById('tat-select-all').checked;
    document.querySelectorAll('.tat-check').forEach(cb => { cb.checked = checked; });
    this.updateDeleteBtn();
  },

  updateDeleteBtn() {
    const checked = document.querySelectorAll('.tat-check:checked').length;
    const btn = document.getElementById('btn-tat-delete-selected');
    if (btn) btn.disabled = checked === 0;
  },

  async deleteSelected() {
    const ids = [...document.querySelectorAll('.tat-check:checked')].map(cb => parseInt(cb.value));
    if (ids.length === 0) return;
    if (!confirm(`هل أنت متأكد من حذف ${ids.length} سجل؟`)) return;
    try {
      await API.del(`/ta-attendance/bulk/${ids.join(',')}`);
      this.loadRecords();
    } catch (e) { alert(e.message); }
  },

  async inlineUpdate(id, field, value) {
    const data = {};
    data[field] = value;
    try {
      await API.put(`/ta-attendance/${id}`, data);
    } catch (e) { alert(e.message); }
  },

  async deleteRecord(id) {
    if (!confirm('هل أنت متأكد من حذف سجل الحضور هذا؟')) return;
    try {
      await API.del(`/ta-attendance/${id}`);
      this.loadRecords();
    } catch (e) { alert(e.message); }
  },

  async loadMarkMode() {
    const cohortSel = document.getElementById('tat-mark-cohort');
    const dateSel = document.getElementById('tat-mark-date');
    const el = document.getElementById('tat-content');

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

    // Only courses with a practical component from the cohort's plan (lab or lab+theory)
    let filteredAssignments = [];
    try {
      filteredAssignments = await API.get(`/assignments?cohort_id=${cohortId}&in_plan=1&course_type=lab,both`);
    } catch (e) { filteredAssignments = []; }

    const campusId = document.getElementById('tat-campus')?.value || this.scope.campusId || '';
    const collegeId = document.getElementById('tat-college')?.value || this.scope.collegeId || '';
    const deptId = document.getElementById('tat-dept')?.value || this.scope.deptId || '';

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
      existing = await API.get(`/ta-attendance?date=${date}&cohort_id=${cohortId}`);
    } catch (e) { existing = []; }

    let html = this.buildMarkModeUI();

    if (filteredAssignments.length === 0) {
      html += '<div class="alert alert-info mt-2">لا توجد مقررات معيّنة تطابق الفلاتر المحددة</div>';
    } else {
      html += `
        <div class="d-flex justify-content-between align-items-center mt-3 mb-2">
          <h6>حضور المساعدين - ${cohort ? cohort.name : ''} (${date})</h6>
          <button class="btn btn-success btn-sm" onclick="TaAttendanceModule.saveBulk()">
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
                <th>المساعد</th>
                <th>النمط</th>
                <th class="center">الحالة</th>
                <th>ملاحظات</th>
              </tr>
            </thead>
            <tbody>`;

      for (let i = 0; i < filteredAssignments.length; i++) {
        const a = filteredAssignments[i];
        const att = existing.find(e => e.assignment_id === a.id);
        const taNames = a.tas && a.tas.length
          ? a.tas.map(ta => `${ta.first_name} ${ta.last_name}`).join(' + ')
          : '<em class="text-muted">غير معيّن</em>';
        const modeLabel = a.teaching_mode === 'platform' ? 'منصة' : a.teaching_mode === 'online' ? 'أونلاين' : 'حضور';
        const status = att ? att.status : 'present';
        const notes = att ? (att.notes || '') : '';

        html += `
          <tr>
            <td class="center">${i + 1}</td>
            <td>${a.course_name_ar || a.course_name_en}</td>
            <td>${a.course_code}</td>
            <td>${taNames}</td>
            <td class="center">${modeLabel}</td>
            <td class="center">
              <select class="form-select form-select-sm tat-status" data-aid="${a.id}" style="width:120px">
                <option value="present" ${status === 'present' ? 'selected' : ''}>حاضر</option>
                <option value="absent" ${status === 'absent' ? 'selected' : ''}>غائب</option>
                <option value="late" ${status === 'late' ? 'selected' : ''}>متأخر</option>
                <option value="excused" ${status === 'excused' ? 'selected' : ''}>معذور</option>
              </select>
            </td>
            <td>
              <input type="text" class="form-control form-control-sm tat-notes" data-aid="${a.id}"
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
          <select class="form-select form-select-sm" id="tat-mark-cohort" onchange="TaAttendanceModule.loadMarkMode()">
            <option value="">-- اختر الدفعة --</option>
            ${this.getFilteredCohorts().map(c => `<option value="${c.id}">${cohortLabel(c)}</option>`).join('')}
          </select>
        </div>
        <div class="col-md-3">
          <label class="form-label form-label-sm">التاريخ:</label>
          <input type="date" class="form-control form-control-sm" id="tat-mark-date"
            value="${new Date().toISOString().split('T')[0]}" onchange="TaAttendanceModule.loadMarkMode()">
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

    const campusId = document.getElementById('tat-campus')?.value || '';
    const collegeId = document.getElementById('tat-college')?.value || '';
    const deptId = document.getElementById('tat-dept')?.value || '';
    const levelId = document.getElementById('tat-level')?.value || '';
    const semester = document.getElementById('tat-semester')?.value || '';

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
    const dateEl = document.getElementById('tat-mark-date');
    const date = dateEl ? dateEl.value : '';
    if (!date) { alert('يرجى اختيار التاريخ'); return; }

    const statusEls = document.querySelectorAll('.tat-status');
    const records = [];

    statusEls.forEach(statusEl => {
      const aid = parseInt(statusEl.dataset.aid);
      const notesEl = document.querySelector(`.tat-notes[data-aid="${aid}"]`);
      records.push({
        assignment_id: aid,
        status: statusEl.value,
        notes: notesEl ? notesEl.value : ''
      });
    });

    if (records.length === 0) { alert('لا توجد سجلات للحفظ'); return; }

    try {
      const res = await API.post('/ta-attendance/bulk', { records, date });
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
        <select class="form-select" id="tat-add-campus" onchange="TaAttendanceModule.onAddFilterChange()">
          <option value="">-- المجمع --</option>
          ${this.campuses.filter(c => c.is_active).map(c => `<option value="${c.id}">${c.name_ar}</option>`).join('')}
        </select>`
      : `
        <input type="hidden" id="tat-add-campus" value="${scopedCampusId || ''}">
        <input type="text" class="form-control" value="${scopedCampus ? scopedCampus.name_ar : ''}" readonly>`;

    const collegeFieldHtml = isAdmin
      ? `
        <select class="form-select" id="tat-add-college" onchange="TaAttendanceModule.onAddFilterChange()">
          <option value="">-- الكلية --</option>
          ${this.colleges.map(c => `<option value="${c.id}">${c.name_ar}</option>`).join('')}
        </select>`
      : `
        <input type="hidden" id="tat-add-college" value="${scopedCollegeId || ''}">
        <input type="text" class="form-control" value="${scopedCollege ? scopedCollege.name_ar : ''}" readonly>`;

    // Department selector: fixed for a scoped department user, otherwise a selectable list.
    const deptFieldHtml = !isAdmin && scopedDeptCode && scopedDept
      ? `
        <input type="hidden" id="tat-add-dept" value="${scopedDept.id}">
        <input type="text" class="form-control" value="${scopedDept.name_ar} (${scopedDept.code})" readonly>`
      : `
        <select class="form-select" id="tat-add-dept" onchange="TaAttendanceModule.onAddFilterChange()">
          <option value="">-- القسم --</option>
        </select>`;

    const modal = document.createElement('div');
    modal.id = 'tat-add-modal';
    modal.className = 'modal show d-block';
    modal.style.cssText = 'background:rgba(0,0,0,0.5)';
    modal.innerHTML = `
      <div class="modal-dialog modal-lg">
        <div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header">
            <h5 class="modal-title">&#10010; إضافة سجل حضور جديد</h5>
            <button type="button" class="btn-close" onclick="TaAttendanceModule.closeAddModal()"></button>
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
                <select class="form-select" id="tat-add-cohort" onchange="TaAttendanceModule.loadAddAssignments()">
                  <option value="">-- اختر الدفعة --</option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label">التاريخ:</label>
                <input type="date" class="form-control" id="tat-add-date" value="${today}">
              </div>
            </div>
            <div class="mb-3">
              <label class="form-label">المقرر / التعيين:</label>
              <select class="form-select" id="tat-add-assignment">
                <option value="">-- اختر الدفعة أولاً --</option>
              </select>
            </div>
            <div class="row g-2">
              <div class="col-md-6">
                <label class="form-label">الحالة:</label>
                <select class="form-select" id="tat-add-status">
                  <option value="present">حاضر</option>
                  <option value="absent">غائب</option>
                  <option value="late">متأخر</option>
                  <option value="excused">معذور</option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label">ملاحظات:</label>
                <input type="text" class="form-control" id="tat-add-notes" placeholder="ملاحظات">
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="TaAttendanceModule.closeAddModal()">إلغاء</button>
            <button class="btn btn-primary" onclick="TaAttendanceModule.saveAdd()">حفظ</button>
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
    const collegeId = document.getElementById('tat-add-college')?.value || '';
    const deptSel = document.getElementById('tat-add-dept');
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
    const campusId = document.getElementById('tat-add-campus')?.value || this.scope.campusId || '';
    const collegeId = document.getElementById('tat-add-college')?.value || this.scope.collegeId || '';
    const deptId = document.getElementById('tat-add-dept')?.value || '';
    const cohortSel = document.getElementById('tat-add-cohort');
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
    const cohortId = document.getElementById('tat-add-cohort')?.value;
    const sel = document.getElementById('tat-add-assignment');
    if (!cohortId) {
      sel.innerHTML = '<option value="">-- اختر الدفعة أولاً --</option>';
      return;
    }
    try {
      // Only courses present in the cohort's curriculum plan with a practical component (lab or lab+theory)
      const assignments = await API.get(`/assignments?cohort_id=${cohortId}&in_plan=1&course_type=lab,both`);
      this.assignments = assignments;
      sel.innerHTML = assignments.length
        ? '<option value="">-- اختر المقرر --</option>' +
          assignments.map(a => {
            const taNames = a.tas && a.tas.length
              ? a.tas.map(ta => `${ta.first_name} ${ta.last_name}`).join(', ')
              : 'غير معيّن';
            return `<option value="${a.id}">${a.course_name_ar || a.course_name_en} (${a.course_code}) - ${taNames}</option>`;
          }).join('')
        : '<option value="">-- لا توجد مقررات --</option>';
    } catch (e) {
      sel.innerHTML = '<option value="">-- خطأ في التحميل --</option>';
    }
  },

  async saveAdd() {
    const assignmentId = document.getElementById('tat-add-assignment')?.value;
    const date = document.getElementById('tat-add-date')?.value;
    const status = document.getElementById('tat-add-status')?.value;
    const notes = document.getElementById('tat-add-notes')?.value;

    if (!assignmentId || !date) {
      alert('يرجى اختيار المقرر والتاريخ');
      return;
    }

    try {
      await API.post('/ta-attendance', {
        assignment_id: parseInt(assignmentId),
        date,
        status,
        notes: notes || ''
      });
      this.closeAddModal();
      if (this.mode === 'records') this.loadRecords();
      else this.loadMarkMode();
    } catch (e) { alert(e.message); }
  },

  closeAddModal() {
    const modal = document.getElementById('tat-add-modal');
    if (modal) modal.remove();
  },

  showEditModal(id) {
    const record = this.records.find(r => r.id === id);
    if (!record) return;

    const taNames = record.tas && record.tas.length
      ? record.tas.map(ta => `${ta.first_name} ${ta.last_name}`).join(' + ')
      : '-';

    const modal = document.createElement('div');
    modal.id = 'tat-edit-modal';
    modal.className = 'modal show d-block';
    modal.style.cssText = 'background:rgba(0,0,0,0.5)';
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header">
            <h5 class="modal-title">&#9998; تعديل سجل الحضور</h5>
            <button type="button" class="btn-close" onclick="TaAttendanceModule.closeEditModal()"></button>
          </div>
          <div class="modal-body">
            <div class="mb-2"><strong>المقرر:</strong> ${record.course_name_ar || record.course_name_en || '-'}</div>
            <div class="mb-2"><strong>الدفعة:</strong> ${cohortLabel(record)}</div>
            <div class="mb-2"><strong>المساعد:</strong> ${taNames}</div>
            <hr>
            <div class="mb-3">
              <label class="form-label">التاريخ:</label>
              <input type="date" class="form-control" id="tat-edit-date" value="${record.date}">
            </div>
            <div class="mb-3">
              <label class="form-label">الحالة:</label>
              <select class="form-select" id="tat-edit-status">
                <option value="present" ${record.status === 'present' ? 'selected' : ''}>حاضر</option>
                <option value="absent" ${record.status === 'absent' ? 'selected' : ''}>غائب</option>
                <option value="late" ${record.status === 'late' ? 'selected' : ''}>متأخر</option>
                <option value="excused" ${record.status === 'excused' ? 'selected' : ''}>معذور</option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">ملاحظات:</label>
              <input type="text" class="form-control" id="tat-edit-notes" value="${(record.notes || '').replace(/"/g, '&quot;')}">
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="TaAttendanceModule.closeEditModal()">إلغاء</button>
            <button class="btn btn-primary" onclick="TaAttendanceModule.saveEdit(${id})">تحديث</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);
  },

  async saveEdit(id) {
    const data = {
      date: document.getElementById('tat-edit-date')?.value,
      status: document.getElementById('tat-edit-status')?.value,
      notes: document.getElementById('tat-edit-notes')?.value || ''
    };

    if (!data.date) { alert('يرجى إدخال التاريخ'); return; }

    try {
      await API.put(`/ta-attendance/${id}`, data);
      this.closeEditModal();
      this.loadRecords();
    } catch (e) { alert(e.message); }
  },

  closeEditModal() {
    const modal = document.getElementById('tat-edit-modal');
    if (modal) modal.remove();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  document.addEventListener('change', (e) => {
    if (e.target.classList.contains('tat-check')) {
      TaAttendanceModule.updateDeleteBtn();
    }
  });
});
