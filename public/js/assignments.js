const AssignmentsModule = {
  colleges: [],
  departments: [],
  cohorts: [],
  levels: [],
  years: [],
  instructors: [],
  tas: [],

  async render() {
    const [colleges, departments, cohorts, levels, years, instructors, tas] = await Promise.all([
      API.get('/colleges'),
      API.get('/departments'),
      API.get('/cohorts'),
      API.get('/levels'),
      API.get('/academic-calendar/years').catch(() => []),
      API.get('/instructors'),
      API.get('/teaching-assistants')
    ]);
    this.colleges = colleges;
    this.departments = departments;
    this.cohorts = cohorts;
    this.levels = levels;
    this.years = years;
    this.instructors = instructors;
    this.tas = tas;

    let html = `
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4>تعيين التدريس</h4>
      </div>
      <div class="row g-2 mb-3">
        <div class="col-md-2 col-sm-4">
          <label class="form-label form-label-sm">العام الدراسي:</label>
          <select class="form-select form-select-sm" id="asg-year" onchange="AssignmentsModule.onYearChange()">
            <option value="">-- كل الأعام --</option>
            ${this.years.map(y => `<option value="${y.id}">${y.name_ar}${y.is_active ? ' (العام الحالي)' : ''}</option>`).join('')}
          </select>
        </div>
        <div class="col-md-2 col-sm-4">
          <label class="form-label form-label-sm">الكلية:</label>
          <select class="form-select form-select-sm" id="asg-college" onchange="AssignmentsModule.filterDepts()">
            <option value="">-- الكلية --</option>
            ${colleges.map(c => `<option value="${c.id}">${c.name_ar} (${c.code})</option>`).join('')}
          </select>
        </div>
        <div class="col-md-2 col-sm-4">
          <label class="form-label form-label-sm">القسم:</label>
          <select class="form-select form-select-sm" id="asg-dept" onchange="AssignmentsModule.filterCohorts()">
            <option value="">-- القسم --</option>
          </select>
        </div>
        <div class="col-md-2 col-sm-4">
          <label class="form-label form-label-sm">المستوى:</label>
          <select class="form-select form-select-sm" id="asg-level" onchange="AssignmentsModule.filterCohorts()">
            <option value="">-- المستوى --</option>
            ${levels.map(l => `<option value="${l.id}">${l.code} (${l.level_number})</option>`).join('')}
          </select>
        </div>
        <div class="col-md-2 col-sm-4">
          <label class="form-label form-label-sm">الفصل الدراسي:</label>
          <select class="form-select form-select-sm" id="asg-semester" onchange="AssignmentsModule.filterCohorts()">
            <option value="">-- الفصل الدراسي --</option>
            <option value="1">الفصل الأول</option>
            <option value="2">الفصل الثاني</option>
            <option value="3">الفصل الصيفي</option>
          </select>
        </div>
        <div class="col-md-2 col-sm-4">
          <label class="form-label form-label-sm">الدفعة:</label>
          <select class="form-select form-select-sm" id="asg-cohort" onchange="AssignmentsModule.loadCohort()">
            <option value="">-- اختر الدفعة --</option>
          </select>
        </div>
      </div>
      <div id="assignments-content"></div>`;

    document.getElementById('app-content').innerHTML = html;
  },

  onYearChange() {
    this.filterCohorts();
  },

  getFilteredCohorts() {
    let filtered = this.cohorts;
    const yearId = document.getElementById('asg-year')?.value;
    const collegeId = document.getElementById('asg-college')?.value;
    const deptId = document.getElementById('asg-dept')?.value;
    const levelId = document.getElementById('asg-level')?.value;
    const semester = document.getElementById('asg-semester')?.value;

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

  filterDepts() {
    const collegeId = document.getElementById('asg-college').value;
    const deptSel = document.getElementById('asg-dept');
    if (!collegeId) {
      deptSel.innerHTML = '<option value="">-- القسم --</option>';
    } else {
      const filtered = this.departments.filter(d => d.college_id == collegeId);
      deptSel.innerHTML = filtered.length
        ? '<option value="">-- اختر القسم --</option>' + filtered.map(d => `<option value="${d.id}">${d.name_ar} (${d.code})</option>`).join('')
        : '<option value="">-- لا توجد أقسام --</option>';
    }
    this.filterCohorts();
  },

  filterCohorts() {
    const cohortSel = document.getElementById('asg-cohort');
    const filtered = this.getFilteredCohorts();
    cohortSel.innerHTML = filtered.length
      ? '<option value="">-- اختر الدفعة --</option>' + filtered.map(c => `<option value="${c.id}">${cohortLabel(c)} (المستوى ${c.level_number})</option>`).join('')
      : '<option value="">-- لا توجد دفعات --</option>';
    document.getElementById('assignments-content').innerHTML = '';
  },

  async loadCohort() {
    const cohortId = document.getElementById('asg-cohort').value;
    if (!cohortId) {
      document.getElementById('assignments-content').innerHTML = '';
      return;
    }

    const cohort = this.cohorts.find(c => c.id == cohortId);
    const schedule = await API.get(`/cohorts/${cohortId}/schedule`);
    const assignments = await API.get(`/assignments?cohort_id=${cohortId}`);

    const assignedCourseIds = assignments.map(a => a.course_id);
    const unassignedCourses = schedule.filter(s => !assignedCourseIds.includes(s.course_id));

    let html = `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <h5>مقررات الدفعة: ${cohort ? cohort.name : ''}</h5>
        ${Auth.canWrite() && unassignedCourses.length > 0
          ? `<button class="btn btn-success btn-sm" onclick="AssignmentsModule.showAdd(${cohortId})">إضافة تعيين</button>`
          : ''}
      </div>`;

    if (assignments.length === 0 && unassignedCourses.length === 0) {
      html += '<div class="alert alert-info">لا توجد مقررات في جدول هذه الدفعة</div>';
    } else {
      html += `
        <table class="table table-sm table-bordered table-hover">
          <thead>
            <tr>
              <th>الترتيب</th>
              <th>المقرر</th>
              <th>الرمز</th>
              <th>النمط</th>
              <th>الأساتذة</th>
              <th>مساعد التدريس</th>
              <th>الحالة</th>
              ${Auth.canWrite() ? '<th>إجراءات</th>' : ''}
            </tr>
          </thead>
          <tbody>`;

      for (const s of schedule) {
        const assignment = assignments.find(a => a.course_id === s.course_id);
        if (assignment) {
          const instNames = assignment.instructors.map(i => `${i.title}${i.first_name} ${i.last_name}`).join(' + ');
          const taNames = assignment.tas.map(t => `${t.first_name} ${t.last_name}`).join(', ');
          const modeLabel = assignment.teaching_mode === 'platform' ? 'منصة' : assignment.teaching_mode === 'online' ? 'أونلاين' : 'حضور';
          html += `
            <tr>
              <td class="center">${s.order_index}</td>
              <td>${s.name_en}</td>
              <td>${s.code}</td>
              <td class="center">${modeLabel}</td>
              <td>${instNames || '<em class="text-muted">-</em>'}</td>
              <td>${taNames || '<em class="text-muted">-</em>'}</td>
              <td class="center"><span class="badge bg-success">معيّن</span></td>
              ${Auth.canWrite() ? `<td class="center">
                <button class="btn btn-sm btn-warning" onclick="AssignmentsModule.showEdit(${assignment.id},${cohortId})">تعديل</button>
                <button class="btn btn-sm btn-danger" onclick="AssignmentsModule.deleteAssignment(${assignment.id},${cohortId})">حذف</button>
              </td>` : ''}
            </tr>`;
        } else {
          html += `
            <tr class="table-light">
              <td class="center">${s.order_index}</td>
              <td>${s.name_en}</td>
              <td>${s.code}</td>
              <td class="center">-</td>
              <td><em class="text-muted">غير معيّن</em></td>
              <td><em class="text-muted">-</em></td>
              <td class="center"><span class="badge bg-warning text-dark">غير معيّن</span></td>
              ${Auth.canWrite() ? `<td class="center">
                <button class="btn btn-sm btn-success" onclick="AssignmentsModule.showAddForCourse(${cohortId},${s.course_id})">تعيين</button>
              </td>` : ''}
            </tr>`;
        }
      }
      html += '</tbody></table>';
    }

    document.getElementById('assignments-content').innerHTML = html;
  },

  showAdd(cohortId) {
    const cohort = this.cohorts.find(c => c.id == cohortId);
    const modeOptions = `
      <option value="on_site">حضور</option>
      <option value="online">أونلاين</option>
      <option value="platform">منصة</option>`;

    const instructorOptions = this.instructors.map(i =>
      `<option value="${i.id}">${i.title}${i.first_name} ${i.last_name}</option>`
    ).join('');

    const taOptions = this.tas.map(t =>
      `<option value="${t.id}">${t.first_name} ${t.last_name}</option>`
    ).join('');

    const modalHtml = `
      <div class="modal show d-block" id="add-assignment-modal" tabindex="-1" style="background:rgba(0,0,0,0.5)">
        <div class="modal-dialog modal-lg"><div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header"><h5 class="modal-title">إضافة تعيين تدريس - ${cohort ? cohort.name : ''}</h5></div>
          <div class="modal-body">
            <div id="asg-add-schedule-list"></div>
            <div id="asg-add-form" class="d-none">
              <input type="hidden" id="asg-course-id">
              <div class="mb-3">
                <label class="form-label">المقرر:</label>
                <input type="text" class="form-control" id="asg-course-label" readonly>
              </div>
              <div class="mb-3">
                <label class="form-label">نمط التدريس:</label>
                <select class="form-select" id="asg-mode">${modeOptions}</select>
              </div>
              <div class="mb-3">
                <label class="form-label">الأساتذة (امسح Ctrl لاختيار عدة):</label>
                <select class="form-select" id="asg-instructors" multiple size="5">${instructorOptions}</select>
              </div>
              <div class="mb-3">
                <label class="form-label">مساعد التدريس:</label>
                <select class="form-select" id="asg-ta">
                  <option value="">بدون</option>
                  ${taOptions}
                </select>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="document.getElementById('add-assignment-modal').remove()">إلغاء</button>
            <button class="btn btn-primary d-none" id="asg-add-save-btn" onclick="AssignmentsModule.saveAdd(${cohortId})">حفظ</button>
          </div>
        </div></div>
      </div>`;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
    this.loadUnassignedCourses(cohortId);
  },

  async showAddForCourse(cohortId, courseId) {
    const cohort = this.cohorts.find(c => c.id == cohortId);
    const schedule = await API.get(`/cohorts/${cohortId}/schedule`);
    const course = schedule.find(s => s.course_id === courseId);

    const modeOptions = `
      <option value="on_site">حضور</option>
      <option value="online">أونلاين</option>
      <option value="platform">منصة</option>`;

    const instructorOptions = this.instructors.map(i =>
      `<option value="${i.id}">${i.title}${i.first_name} ${i.last_name}</option>`
    ).join('');

    const taOptions = this.tas.map(t =>
      `<option value="${t.id}">${t.first_name} ${t.last_name}</option>`
    ).join('');

    const modalHtml = `
      <div class="modal show d-block" id="add-assignment-modal" tabindex="-1" style="background:rgba(0,0,0,0.5)">
        <div class="modal-dialog"><div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header"><h5 class="modal-title">تعيين مقرر - ${cohort ? cohort.name : ''}</h5></div>
          <div class="modal-body">
            <input type="hidden" id="asg-course-id" value="${courseId}">
            <div class="mb-3">
              <label class="form-label">المقرر:</label>
              <input type="text" class="form-control" value="${course ? course.name_en + ' (' + course.code + ')' : ''}" readonly>
            </div>
            <div class="mb-3">
              <label class="form-label">نمط التدريس:</label>
              <select class="form-select" id="asg-mode">${modeOptions}</select>
            </div>
            <div class="mb-3">
              <label class="form-label">الأساتذة (امسح Ctrl لاختيار عدة):</label>
              <select class="form-select" id="asg-instructors" multiple size="5">${instructorOptions}</select>
            </div>
            <div class="mb-3">
              <label class="form-label">مساعد التدريس:</label>
              <select class="form-select" id="asg-ta">
                <option value="">بدون</option>
                ${taOptions}
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="document.getElementById('add-assignment-modal').remove()">إلغاء</button>
            <button class="btn btn-primary" onclick="AssignmentsModule.saveAdd(${cohortId})">حفظ</button>
          </div>
        </div></div>
      </div>`;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
  },

  async loadUnassignedCourses(cohortId) {
    const schedule = await API.get(`/cohorts/${cohortId}/schedule`);
    const assignments = await API.get(`/assignments?cohort_id=${cohortId}`);
    const assignedCourseIds = assignments.map(a => a.course_id);
    const unassigned = schedule.filter(s => !assignedCourseIds.includes(s.course_id));

    const listEl = document.getElementById('asg-add-schedule-list');
    if (!listEl) return;

    if (unassigned.length === 0) {
      listEl.innerHTML = '<div class="alert alert-info">جميع المقررات معيّنة بالفعل</div>';
      return;
    }

    listEl.innerHTML = `
      <label class="form-label fw-bold">اختر المقرر المراد تعيينه:</label>
      <div class="list-group">
        ${unassigned.map(s => `
          <button type="button" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
            onclick="AssignmentsModule.selectCourseForAdd(${s.course_id}, '${s.name_en.replace(/'/g, "\\'")}', '${s.code}')">
            <span>${s.name_en} (${s.code})</span>
          </button>
        `).join('')}
      </div>`;
  },

  selectCourseForAdd(courseId, name, code) {
    document.getElementById('asg-course-id').value = courseId;
    document.getElementById('asg-course-label').value = `${name} (${code})`;
    document.getElementById('asg-add-schedule-list').classList.add('d-none');
    document.getElementById('asg-add-form').classList.remove('d-none');
    document.getElementById('asg-add-save-btn').classList.remove('d-none');
  },

  async saveAdd(cohortId) {
    const courseId = document.getElementById('asg-course-id').value;
    const mode = document.getElementById('asg-mode').value;
    const instSelect = document.getElementById('asg-instructors');
    const instructor_ids = Array.from(instSelect.selectedOptions).map(o => parseInt(o.value));
    const taVal = document.getElementById('asg-ta').value;

    if (!courseId) { alert('يرجى اختيار مقرر'); return; }

    try {
      await API.post('/assignments', {
        cohort_id: parseInt(cohortId),
        course_id: parseInt(courseId),
        teaching_mode: mode,
        instructor_ids,
        ta_ids: taVal ? [parseInt(taVal)] : []
      });
      document.getElementById('add-assignment-modal').remove();
      this.loadCohort();
    } catch (e) { alert(e.message); }
  },

  async showEdit(assignmentId, cohortId) {
    const a = await API.get(`/assignments/${assignmentId}`);
    const selectedInst = a.instructors.map(i => i.id);
    const selectedTA = a.tas.map(t => t.id);

    const modeOptions = ['on_site', 'online', 'platform'].map(m =>
      `<option value="${m}" ${a.teaching_mode === m ? 'selected' : ''}>${m === 'platform' ? 'منصة' : m === 'online' ? 'أونلاين' : 'حضور'}</option>`
    ).join('');

    const instructorOptions = this.instructors.map(i =>
      `<option value="${i.id}" ${selectedInst.includes(i.id) ? 'selected' : ''}>${i.title}${i.first_name} ${i.last_name}</option>`
    ).join('');

    const taOptions = this.tas.map(t =>
      `<option value="${t.id}" ${selectedTA.includes(t.id) ? 'selected' : ''}>${t.first_name} ${t.last_name}</option>`
    ).join('');

    const modalHtml = `
      <div class="modal show d-block" id="edit-assignment-modal" tabindex="-1" style="background:rgba(0,0,0,0.5)">
        <div class="modal-dialog"><div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header"><h5 class="modal-title">تعديل تعيين التدريس</h5></div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">المقرر:</label>
              <input type="text" class="form-control" value="${a.course_name_en} (${a.course_code})" readonly>
            </div>
            <div class="mb-3">
              <label class="form-label">نمط التدريس:</label>
              <select class="form-select" id="a-mode">${modeOptions}</select>
            </div>
            <div class="mb-3">
              <label class="form-label">الأساتذة (امسح Ctrl لاختيار عدة):</label>
              <select class="form-select" id="a-instructors" multiple size="5">${instructorOptions}</select>
            </div>
            <div class="mb-3">
              <label class="form-label">مساعد التدريس:</label>
              <select class="form-select" id="a-ta">
                <option value="">بدون</option>
                ${taOptions}
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="document.getElementById('edit-assignment-modal').remove()">إلغاء</button>
            <button class="btn btn-primary" onclick="AssignmentsModule.saveEdit(${assignmentId},${cohortId})">حفظ</button>
          </div>
        </div></div>
      </div>`;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
  },

  async saveEdit(assignmentId, cohortId) {
    const instSelect = document.getElementById('a-instructors');
    const instructor_ids = Array.from(instSelect.selectedOptions).map(o => parseInt(o.value));
    const taVal = document.getElementById('a-ta').value;

    try {
      await API.put(`/assignments/${assignmentId}`, {
        teaching_mode: document.getElementById('a-mode').value,
        instructor_ids,
        ta_ids: taVal ? [parseInt(taVal)] : []
      });
      document.getElementById('edit-assignment-modal').remove();
      this.loadCohort();
    } catch (e) { alert(e.message); }
  },

  async deleteAssignment(assignmentId, cohortId) {
    if (!confirm('هل أنت متأكد من حذف هذا التعيين؟')) return;
    try {
      await API.del(`/assignments/${assignmentId}`);
      this.loadCohort();
    } catch (e) { alert(e.message); }
  }
};
