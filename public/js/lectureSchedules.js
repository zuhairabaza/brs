const LectureSchedulesModule = {
  colleges: [],
  departments: [],
  cohorts: [],
  levels: [],
  assignments: [],
  schedules: [],

  days: [
    { key: 'Saturday',  label: 'السبت' },
    { key: 'Sunday',    label: 'الأحد' },
    { key: 'Monday',    label: 'الاثنين' },
    { key: 'Tuesday',   label: 'الثلاثاء' },
    { key: 'Wednesday', label: 'الأربعاء' },
    { key: 'Thursday',  label: 'الخميس' }
  ],

  timeSlots: [
    { start: '08:00', end: '10:00', label: 'المحاضرة الأولى' },
    { start: '10:00', end: '12:00', label: 'المحاضرة الثانية' },
    { start: '12:00', end: '14:00', label: 'المحاضرة الثالثة' },
    { start: '14:00', end: '16:00', label: 'المحاضرة الرابعة' }
  ],

  async render() {
    const [colleges, departments, cohorts, levels, years, campuses] = await Promise.all([
      API.get('/colleges'),
      API.get('/departments'),
      API.get('/cohorts'),
      API.get('/levels'),
      API.get('/academic-calendar/years').catch(() => []),
      API.get('/campuses').catch(() => [])
    ]);
    this.colleges = colleges;
    this.departments = departments;
    this.cohorts = cohorts;
    this.levels = levels;
    this.years = years;
    this.campuses = campuses;

    const scopedCampusId = Auth.isAdmin() ? '' : Auth.getCampusId();
    const showCampusFilter = Auth.isAdmin() || !scopedCampusId;
    const campusFilterHtml = showCampusFilter
      ? `
        <div class="col-md-2 col-sm-4">
          <label class="form-label form-label-sm">المجمع:</label>
          <select class="form-select form-select-sm" id="ls-campus" onchange="LectureSchedulesModule.onCampusChange()">
            <option value="">-- المجمع --</option>
            ${campuses.filter(c => c.is_active).map(c => `<option value="${c.id}">${c.name_ar}</option>`).join('')}
          </select>
        </div>`
      : '';

    let html = `
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4>&#128197; جداول المحاضرات الأسبوعية</h4>
        <div class="d-flex gap-2">
          <button class="btn btn-success btn-sm" onclick="LectureSchedulesModule.saveAll()">
            &#128190; حفظ الكل
          </button>
        </div>
      </div>

      <!-- Filters -->
      <div class="card mb-3">
        <div class="card-body py-2">
          <div class="row g-2 align-items-end">
            ${campusFilterHtml}
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">العام الدراسي:</label>
              <select class="form-select form-select-sm" id="ls-year" onchange="LectureSchedulesModule.onYearChange()">
                <option value="">-- كل الأعام --</option>
                ${this.years.map(y => `<option value="${y.id}">${y.name_ar}</option>`).join('')}
              </select>
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">الكلية:</label>
              <select class="form-select form-select-sm" id="ls-college" onchange="LectureSchedulesModule.onCollegeChange()">
                <option value="">-- الكلية --</option>
                ${colleges.map(c => `<option value="${c.id}">${c.name_ar}</option>`).join('')}
              </select>
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">القسم:</label>
              <select class="form-select form-select-sm" id="ls-dept" onchange="LectureSchedulesModule.onDeptChange()">
                <option value="">-- القسم --</option>
              </select>
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">المستوى:</label>
              <select class="form-select form-select-sm" id="ls-level" onchange="LectureSchedulesModule.onLevelChange()">
                <option value="">-- المستوى --</option>
                ${levels.map(l => `<option value="${l.id}">${l.code} (${l.level_number})</option>`).join('')}
              </select>
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">الفصل الدراسي:</label>
              <select class="form-select form-select-sm" id="ls-semester" onchange="LectureSchedulesModule.onSemesterChange()">
                <option value="">-- الفصل الدراسي --</option>
                <option value="1">الفصل الأول</option>
                <option value="2">الفصل الثاني</option>
                <option value="3">الفصل الصيفي</option>
              </select>
            </div>
            <div class="col-md-2 col-sm-4">
              <label class="form-label form-label-sm">الدفعة:</label>
              <select class="form-select form-select-sm" id="ls-cohort" onchange="LectureSchedulesModule.loadSchedule()">
                <option value="">-- اختر الدفعة --</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div id="ls-content"></div>`;

    document.getElementById('app-content').innerHTML = html;
  },

  onYearChange() {
    this.updateCohortDropdown();
    document.getElementById('ls-content').innerHTML = '';
  },

  onCampusChange() {
    this.updateCohortDropdown();
    document.getElementById('ls-content').innerHTML = '';
  },

  onCollegeChange() {
    const collegeId = document.getElementById('ls-college').value;
    const deptSel = document.getElementById('ls-dept');
    if (!collegeId) {
      deptSel.innerHTML = '<option value="">-- القسم --</option>';
      this.updateCohortDropdown();
      document.getElementById('ls-content').innerHTML = '';
      return;
    }
    const filtered = this.departments.filter(d => d.college_id == collegeId);
    deptSel.innerHTML = filtered.length
      ? '<option value="">-- اختر القسم --</option>' + filtered.map(d => `<option value="${d.id}">${d.name_ar} (${d.code})</option>`).join('')
      : '<option value="">-- لا توجد أقسام --</option>';
    this.updateCohortDropdown();
    document.getElementById('ls-content').innerHTML = '';
  },

  onDeptChange() {
    this.updateCohortDropdown();
    document.getElementById('ls-content').innerHTML = '';
  },

  onLevelChange() {
    this.updateCohortDropdown();
    document.getElementById('ls-content').innerHTML = '';
  },

  onSemesterChange() {
    this.updateCohortDropdown();
    document.getElementById('ls-content').innerHTML = '';
  },

  getFilteredCohorts() {
    let filtered = this.cohorts;
    const scopedCampusId = Auth.isAdmin() ? '' : (Auth.getCampusId() || '');
    const campusId = document.getElementById('ls-campus')?.value || scopedCampusId;
    const yearId = document.getElementById('ls-year')?.value;
    const collegeId = document.getElementById('ls-college')?.value;
    const deptId = document.getElementById('ls-dept')?.value;
    const levelId = document.getElementById('ls-level')?.value;
    const semester = document.getElementById('ls-semester')?.value;

    if (campusId) {
      filtered = filtered.filter(c => c.campus_id == campusId);
    }
    if (yearId) {
      const year = this.years.find(y => y.id == yearId);
      if (year) {
        const startY = new Date(year.start_date).getFullYear();
        const endY = new Date(year.end_date).getFullYear();
        filtered = filtered.filter(c => c.academic_year >= startY && c.academic_year <= endY);
      }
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

  updateCohortDropdown() {
    const cohortSel = document.getElementById('ls-cohort');
    const filtered = this.getFilteredCohorts();
    cohortSel.innerHTML = filtered.length
      ? '<option value="">-- اختر الدفعة --</option>' + filtered.map(c => `<option value="${c.id}">${cohortLabel(c)}</option>`).join('')
      : '<option value="">-- لا توجد دفعات --</option>';
  },

  // Dropdown options built from the cohort's plan courses; courses without a
  // teaching assignment stay visible but disabled
  renderCourseOptions(selectedAssignment) {
    const cohortId = document.getElementById('ls-cohort')?.value;
    const cohort = this.cohorts.find(c => c.id == cohortId);
    const campusId = cohort ? cohort.campus_id : null;

    return (this.courseOptions || []).map(o => {
      const val = o.assignment ? o.assignment.id : '';
      const selected = val && val == selectedAssignment ? 'selected' : '';
      const disabled = o.assignment ? '' : 'disabled';
      let label = o.name_en || o.code;
      if (o.assignment && campusId) {
        const instructors = (o.assignment.instructors || [])
          .filter(i => i.campus_id == campusId);
        const tas = (o.assignment.tas || [])
          .filter(t => t.campus_id == campusId);
        const names = [];
        instructors.forEach(i => names.push(`${i.title || ''}${i.first_name} ${i.last_name}`));
        tas.forEach(t => names.push(`${t.title || ''}${t.first_name} ${t.last_name}`));
        if (names.length) label += ` [${names.join(', ')}]`;
      }
      return `<option value="${val}" ${selected} ${disabled}>${label}${o.assignment ? '' : ' - غير معيّن'}</option>`;
    }).join('');
  },

  async loadSchedule() {
    const cohortId = document.getElementById('ls-cohort')?.value;
    const el = document.getElementById('ls-content');

    if (!cohortId) {
      el.innerHTML = '<div class="alert alert-info">يرجى اختيار دفعة لعرض جدول المحاضرات</div>';
      return;
    }

    const cohort = this.cohorts.find(c => c.id == cohortId);

    let assignments = [];
    try {
      // Only courses present in the cohort's curriculum plan
      assignments = await API.get(`/assignments?cohort_id=${cohortId}&in_plan=1`);
      this.assignments = assignments;
    } catch (e) { assignments = []; }

    // Full course list of the cohort's curriculum plan (includes not-yet-assigned courses)
    let planCourses = [];
    try {
      planCourses = await API.get(`/cohorts/${cohortId}/schedule`);
    } catch (e) { planCourses = []; }

    // Map every plan course to its teaching assignment (may be null if not assigned yet)
    this.courseOptions = planCourses.map(pc => ({
      ...pc,
      assignment: assignments.find(a => a.course_id === pc.course_id) || null
    })).filter(opt => {
      // Filter by cohort campus: only keep assignments whose instructors/TAs belong to the cohort's campus
      const a = opt.assignment;
      if (!a) return true;
      const campusId = cohort ? cohort.campus_id : null;
      if (!campusId) return true;
      const instructors = a.instructors || [];
      const tas = a.tas || [];
      // Keep if at least one instructor or TA is from the cohort's campus
      const hasInstructor = instructors.some(i => i.campus_id == campusId);
      const hasTA = tas.some(t => t.campus_id == campusId);
      // Also keep if no instructors/TAs assigned yet (course unassigned)
      return hasInstructor || hasTA || (instructors.length === 0 && tas.length === 0);
    });

    let schedules = [];
    try {
      const campusParam = cohort && cohort.campus_id ? `&campus_id=${cohort.campus_id}` : '';
      schedules = await API.get(`/lecture-schedules?cohort_id=${cohortId}${campusParam}`);
      this.schedules = schedules;
    } catch (e) { schedules = []; }

    if (schedules.length > 0) {
      const existingAssignments = this.assignments;
      const cohortCampus = cohort ? cohort.campus_id : null;

      let viewHtml = `
        <div class="d-flex justify-content-between align-items-center mb-2">
          <h6 class="mb-0">&#128197; جدول المحاضرات الحالي - ${cohort ? cohort.name : ''}</h6>
          <div class="d-flex gap-2">
            <button class="btn btn-primary btn-sm" onclick="LectureSchedulesModule.editSchedule()">
              &#9998; تعديل الجدول
            </button>
            <button class="btn btn-outline-danger btn-sm" onclick="LectureSchedulesModule.confirmClear()">
              &#128465; مسح بيانات الجدول
            </button>
          </div>
        </div>
        <div class="table-responsive">
          <table class="table table-bordered ls-grid ls-view">
            <thead class="table-dark">
              <tr>
                <th class="center" style="width:70px">اليوم</th>
                ${this.timeSlots.map(s => `<th class="center" style="width:160px"><small>${s.label}</small><br><small class="opacity-75">${s.start} - ${s.end}</small></th>`).join('')}
              </tr>
            </thead>
            <tbody>`;

      for (const day of this.days) {
        viewHtml += `<tr>
          <td class="center fw-bold" style="background:#f0f4f8;font-size:11px">${day.label}</td>`;

        for (const slot of this.timeSlots) {
          const rec = schedules.find(s => s.day_of_week === day.key && s.start_time === slot.start);
          let cellContent = '<span class="text-muted" style="font-size:9px">-</span>';

          if (rec) {
            const assign = existingAssignments.find(a => a.id === rec.assignment_id);
            if (assign) {
              const courseName = assign.course_name_en || assign.course_code;
              const campusInstructors = cohortCampus
                ? (assign.instructors || []).filter(i => i.campus_id == cohortCampus)
                : (assign.instructors || []);
              const campusTas = cohortCampus
                ? (assign.tas || []).filter(t => t.campus_id == cohortCampus)
                : (assign.tas || []);
              const instNames = campusInstructors.length
                ? campusInstructors.map(i => `${i.title || ''}${i.first_name} ${i.last_name}`).join(', ')
                : '';
              const taNames = campusTas.length
                ? campusTas.map(t => `${t.title || ''}${t.first_name} ${t.last_name}`).join(', ')
                : '';
              cellContent = `
                <div style="font-size:9px;line-height:1.3">
                  <strong>${courseName}</strong>
                  ${instNames ? `<br><span class="text-muted">&#128104;&#8205;&#127979; ${instNames}</span>` : ''}
                  ${taNames ? `<br><span class="text-muted">&#128104;&#8205;&#127979; ${taNames}</span>` : ''}
                  ${rec.room ? `<br><small>&#128205; ${rec.room}</small>` : ''}
                </div>`;
            }
          }

          viewHtml += `<td class="ls-cell" style="padding:2px">${cellContent}</td>`;
        }

        viewHtml += '</tr>';
      }

      viewHtml += '</tbody></table></div>';
      viewHtml += `<small class="text-muted">عدد السجلات: ${schedules.length}</small>`;

      el.innerHTML = viewHtml;
      return;
    }

    let html = `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <h6 class="mb-0">جدول المحاضرات - ${cohort ? cohort.name : ''}</h6>
        <span class="badge bg-secondary">${this.courseOptions.length} مقرر</span>
      </div>`;

    if (this.courseOptions.length === 0) {
      html += '<div class="alert alert-warning">لا توجد مقررات في الخطة الدراسية لهذه الدفعة. يرجى إضافة مقررات للخطة أولاً.</div>';
    } else {
      html += `<div class="table-responsive">
        <table class="table table-bordered ls-grid">
          <thead class="table-dark">
            <tr>
              <th class="center" style="width:70px">اليوم</th>
              ${this.timeSlots.map(s => `<th class="center" style="width:160px"><small>${s.label}</small><br><small class="opacity-75">${s.start} - ${s.end}</small></th>`).join('')}
            </tr>
          </thead>
          <tbody>`;

      for (const day of this.days) {
        html += `<tr>
          <td class="center fw-bold" style="background:#f0f4f8;font-size:11px">${day.label}</td>`;

        for (const slot of this.timeSlots) {
          const existing = schedules.find(s => s.day_of_week === day.key && s.start_time === slot.start);
          const selectedAssignment = existing ? existing.assignment_id : '';
          const room = existing ? (existing.room || '') : '';

          html += `
            <td class="ls-cell" style="padding:2px">
              <select class="form-select form-select-sm ls-assign" data-day="${day.key}" data-start="${slot.start}" data-end="${slot.end}"
                style="font-size:9px;padding:1px 2px;min-height:22px;width:100%">
                <option value="">-- فارغ --</option>
                ${this.renderCourseOptions(selectedAssignment)}
              </select>
              <input type="text" class="form-control form-control-sm ls-room" data-day="${day.key}" data-start="${slot.start}"
                value="${room}" placeholder="القاعة" style="font-size:9px;padding:1px 2px;min-height:20px;width:100%;margin-top:1px">
            </td>`;
        }

        html += '</tr>';
      }

      html += '</tbody></table></div>';

      const unassigned = this.courseOptions.filter(o => !o.assignment).length;
      html += `
        <div class="d-flex justify-content-between align-items-center mt-2">
          <div class="d-flex gap-2">
            <button class="btn btn-success btn-sm" onclick="LectureSchedulesModule.saveAll()">
              &#128190; حفظ الكل
            </button>
            <button class="btn btn-outline-danger btn-sm" onclick="LectureSchedulesModule.clearAll()">
              &#128465; مسح الكل
            </button>
          </div>
          <small class="text-muted">عدد السجلات: ${schedules.length}${unassigned ? ` | <span class="text-warning">${unassigned} مقرر غير معيّن</span>` : ''}</small>
        </div>`;
    }

    el.innerHTML = html;
  },

  async saveAll() {
    const cohortId = document.getElementById('ls-cohort')?.value;
    if (!cohortId) { alert('يرجى اختيار دفعة أولاً'); return; }

    const cohort = this.cohorts.find(c => c.id == cohortId);
    const campusId = cohort ? cohort.campus_id : null;

    const assignEls = document.querySelectorAll('.ls-assign');
    const records = [];

    assignEls.forEach(sel => {
      const assignmentId = parseInt(sel.value);
      if (!assignmentId) return;

      const day = sel.dataset.day;
      const startTime = sel.dataset.start;
      const endTime = sel.dataset.end;
      const roomEl = document.querySelector(`.ls-room[data-day="${day}"][data-start="${startTime}"]`);

      records.push({
        assignment_id: assignmentId,
        day_of_week: day,
        start_time: startTime,
        end_time: endTime,
        room: roomEl ? roomEl.value : '',
        campus_id: campusId
      });
    });

    if (records.length === 0) { alert('لا توجد بيانات للحفظ'); return; }

    try {
      const res = await API.post('/lecture-schedules/bulk', { records });
      alert(`تم حفظ ${res.saved} سجل جدول محاضرات`);
      this.loadSchedule();
    } catch (e) { alert(e.message); }
  },

  async clearAll() {
    try {
      const ids = this.schedules.map(s => s.id);
      if (ids.length > 0) {
        await API.del(`/lecture-schedules/bulk/${ids.join(',')}`);
      }
      this.closeConfirm();
      this.loadSchedule();
    } catch (e) { alert(e.message); }
  },

  editSchedule() {
    const el = document.getElementById('ls-content');
    const cohort = this.cohorts.find(c => c.id == document.getElementById('ls-cohort')?.value);
    const schedules = this.schedules;

    let html = `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <h6 class="mb-0">&#9998; تعديل جدول المحاضرات - ${cohort ? cohort.name : ''}</h6>
        <span class="badge bg-warning text-dark">${schedules.length} سجل</span>
      </div>
      <div class="table-responsive">
        <table class="table table-bordered ls-grid">
          <thead class="table-dark">
            <tr>
              <th class="center" style="width:70px">اليوم</th>
              ${this.timeSlots.map(s => `<th class="center" style="width:160px"><small>${s.label}</small><br><small class="opacity-75">${s.start} - ${s.end}</small></th>`).join('')}
            </tr>
          </thead>
          <tbody>`;

    for (const day of this.days) {
      html += `<tr>
        <td class="center fw-bold" style="background:#f0f4f8;font-size:11px">${day.label}</td>`;

      for (const slot of this.timeSlots) {
        const rec = schedules.find(s => s.day_of_week === day.key && s.start_time === slot.start);
        const selectedAssignment = rec ? rec.assignment_id : '';
        const room = rec ? (rec.room || '') : '';

        html += `
          <td class="ls-cell" style="padding:2px">
            <select class="form-select form-select-sm ls-assign" data-day="${day.key}" data-start="${slot.start}" data-end="${slot.end}"
              style="font-size:9px;padding:1px 2px;min-height:22px;width:100%">
              <option value="">-- فارغ --</option>
              ${this.renderCourseOptions(selectedAssignment)}
            </select>
            <input type="text" class="form-control form-control-sm ls-room" data-day="${day.key}" data-start="${slot.start}"
              value="${room}" placeholder="القاعة" style="font-size:9px;padding:1px 2px;min-height:20px;width:100%;margin-top:1px">
          </td>`;
      }

      html += '</tr>';
    }

    html += '</tbody></table></div>';
    html += `
      <div class="d-flex justify-content-between align-items-center mt-2">
        <div class="d-flex gap-2">
          <button class="btn btn-success btn-sm" onclick="LectureSchedulesModule.saveAll()">
            &#128190; حفظ التعديلات
          </button>
          <button class="btn btn-secondary btn-sm" onclick="LectureSchedulesModule.loadSchedule()">
            &#8592; رجوع
          </button>
        </div>
      </div>`;

    el.innerHTML = html;
  },

  confirmClear() {
    const count = this.schedules.length;
    const cohort = this.cohorts.find(c => c.id == document.getElementById('ls-cohort')?.value);
    const name = cohort ? cohort.name : '';

    const modal = document.createElement('div');
    modal.id = 'ls-confirm-modal';
    modal.className = 'modal show d-block';
    modal.style.cssText = 'background:rgba(0,0,0,0.5)';
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header bg-danger text-white">
            <h5 class="modal-title">&#9888; تأكيد مسح بيانات الجدول</h5>
            <button type="button" class="btn-close btn-close-white" onclick="LectureSchedulesModule.closeConfirm()"></button>
          </div>
          <div class="modal-body">
            <p>هل أنت متأكد من مسح جميع بيانات جدول المحاضرات للدفعة:</p>
            <p class="fw-bold fs-5">${name}</p>
            <p class="text-danger"><strong>عدد السجلات المراد مسحها: ${count} سجل</strong></p>
            <p class="text-muted small">لا يمكن التراجع عن هذا الإجراء.</p>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="LectureSchedulesModule.closeConfirm()">إلغاء</button>
            <button class="btn btn-danger" onclick="LectureSchedulesModule.clearAll()">نعم، مسح الكل</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);
  },

  closeConfirm() {
    const modal = document.getElementById('ls-confirm-modal');
    if (modal) modal.remove();
  }
};
