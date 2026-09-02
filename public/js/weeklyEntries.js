const WeeklyEntriesModule = {
  colleges: [],
  departments: [],
  cohorts: [],
  periods: [],

  async render() {
    const [colleges, departments, cohorts, periods] = await Promise.all([
      API.get('/colleges'),
      API.get('/departments'),
      API.get('/cohorts'),
      API.get('/weekly-periods')
    ]);
    this.colleges = colleges;
    this.departments = departments;
    this.cohorts = cohorts;
    this.periods = periods;

    const today = new Date().toISOString().split('T')[0];

    let html = `
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4>متابعة الحضور اليومي</h4>
      </div>
      <div class="row mb-3">
        <div class="col-md-2">
          <label class="form-label">الكلية:</label>
          <select class="form-select" id="we-college" onchange="WeeklyEntriesModule.filterDepts()">
            <option value="">-- الكلية --</option>
            ${colleges.map(c => `<option value="${c.id}">${c.name_ar} (${c.code})</option>`).join('')}
          </select>
        </div>
        <div class="col-md-2">
          <label class="form-label">القسم:</label>
          <select class="form-select" id="we-dept" onchange="WeeklyEntriesModule.filterByDept()">
            <option value="">-- القسم --</option>
          </select>
        </div>
        <div class="col-md-2">
          <label class="form-label">المستوى:</label>
          <select class="form-select" id="we-level" onchange="WeeklyEntriesModule.filterCohorts()">
            <option value="">-- المستوى --</option>
            <option value="1">الأول</option>
            <option value="2">الثاني</option>
            <option value="3">الثالث</option>
            <option value="4">الرابع</option>
            <option value="5">الخامس</option>
          </select>
        </div>
        <div class="col-md-2">
          <label class="form-label">الفصل:</label>
          <select class="form-select" id="we-semester" onchange="WeeklyEntriesModule.filterCohorts()">
            <option value="">-- الفصل --</option>
            <option value="1">الأول</option>
            <option value="2">الثاني</option>
          </select>
        </div>
        <div class="col-md-2">
          <label class="form-label">التاريخ:</label>
          <input type="date" class="form-control" id="we-date" value="${today}" onchange="WeeklyEntriesModule.load()">
        </div>
      </div>
      <div class="row mb-3">
        <div class="col-md-3">
          <label class="form-label">الأسبوع:</label>
          <select class="form-select" id="we-period" onchange="WeeklyEntriesModule.load()">
            <option value="">-- اختر الأسبوع --</option>
            ${periods.map(p => `<option value="${p.id}">الأسبوع ${p.week_number} (${p.date_from} - ${p.date_to})</option>`).join('')}
          </select>
        </div>
        <div class="col-md-3">
          <label class="form-label">الدفعة:</label>
          <select class="form-select" id="we-cohort" onchange="WeeklyEntriesModule.load()">
            <option value="">-- اختر الدفعة --</option>
          </select>
        </div>
        <div class="col-md-3 d-flex align-items-end">
          ${Auth.canWrite() ? `<button class="btn btn-info me-2" onclick="WeeklyEntriesModule.copyLastWeek()">نسخ من الأسبوع السابق</button>
          <button class="btn btn-success" onclick="WeeklyEntriesModule.saveAll()">حفظ الكل</button>` : ''}
        </div>
      </div>
      <div id="we-content"></div>`;

    document.getElementById('app-content').innerHTML = html;
  },

  filterDepts() {
    const collegeId = document.getElementById('we-college').value;
    const deptSel = document.getElementById('we-dept');
    if (!collegeId) {
      deptSel.innerHTML = '<option value="">-- القسم --</option>';
      document.getElementById('we-cohort').innerHTML = '<option value="">-- اختر الدفعة --</option>';
      document.getElementById('we-content').innerHTML = '';
      return;
    }
    const filtered = this.departments.filter(d => d.college_id == collegeId);
    deptSel.innerHTML = filtered.length
      ? '<option value="">-- اختر القسم --</option>' + filtered.map(d => `<option value="${d.id}">${d.name_ar} (${d.code})</option>`).join('')
      : '<option value="">-- لا توجد أقسام --</option>';
    document.getElementById('we-cohort').innerHTML = '<option value="">-- اختر الدفعة --</option>';
    document.getElementById('we-content').innerHTML = '';
  },

  filterByDept() {
    this.filterCohorts();
  },

  filterCohorts() {
    const deptId = document.getElementById('we-dept').value;
    const level = document.getElementById('we-level').value;
    const semester = document.getElementById('we-semester').value;
    const cohortSel = document.getElementById('we-cohort');

    if (!deptId) {
      cohortSel.innerHTML = '<option value="">-- اختر الدفعة --</option>';
      document.getElementById('we-content').innerHTML = '';
      return;
    }

    const dept = this.departments.find(d => d.id == deptId);
    let filtered = dept ? this.cohorts.filter(c => c.dept_code === dept.code) : [];

    if (level) {
      filtered = filtered.filter(c => c.level_number == level);
    }

    cohortSel.innerHTML = filtered.length
      ? '<option value="">-- اختر الدفعة --</option>' + filtered.map(c => `<option value="${c.id}">${cohortLabel(c)} (م${c.level_number} - ف${c.semester || '?'})</option>`).join('')
      : '<option value="">-- لا توجد دفعات --</option>';
    document.getElementById('we-content').innerHTML = '';
  },

  async load() {
    const periodId = document.getElementById('we-period').value;
    const cohortId = document.getElementById('we-cohort').value;
    const date = document.getElementById('we-date').value;
    const canEdit = Auth.canWrite();

    if (!cohortId) {
      document.getElementById('we-content').innerHTML = '';
      return;
    }

    const cohort = this.cohorts.find(c => c.id == cohortId);
    const schedule = await API.get(`/cohorts/${cohortId}/schedule`);
    const assignments = await API.get(`/assignments?cohort_id=${cohortId}`);

    let entries = [];
    if (periodId) {
      for (const a of assignments) {
        const existing = await API.get(`/weekly-entries?assignment_id=${a.id}&period_id=${periodId}`);
        if (existing.length > 0) entries.push(existing[0]);
      }
    }

    let html = `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <h5>حضور الأساتذة - ${cohort ? cohort.name : ''} ${date ? '(' + date + ')' : ''}</h5>
      </div>`;

    if (assignments.length === 0) {
      html += '<div class="alert alert-info">لا توجد مقررات معيّنة لهذه الدفعة</div>';
    } else {
      html += `
        <table class="table table-sm table-bordered table-hover">
          <thead>
            <tr>
              <th class="center">الترتيب</th>
              <th>المقرر</th>
              <th>الرمز</th>
              <th>الأستاذ</th>
              <th>النمط</th>
              <th class="center">المحاضرات</th>
              <th class="center">المعامل</th>
              <th class="center">Quiz</th>
              <th class="center">Midterm</th>
              <th class="center">ملاحظات</th>
              <th class="center">الحالة</th>
            </tr>
          </thead>
          <tbody>`;

      for (let i = 0; i < schedule.length; i++) {
        const s = schedule[i];
        const assignment = assignments.find(a => a.course_id === s.course_id);
        const entry = assignment ? entries.find(e => e.assignment_id === assignment.id) : null;

        const instNames = assignment
          ? assignment.instructors.map(inst => `${inst.title}${inst.first_name} ${inst.last_name}`).join(' + ')
          : '<em class="text-muted">غير معيّن</em>';
        const modeLabel = assignment
          ? (assignment.teaching_mode === 'platform' ? 'منصة' : assignment.teaching_mode === 'online' ? 'أونلاين' : 'حضور')
          : '-';

        const lecCount = entry ? entry.lectures_count : 0;
        const labCount = entry ? entry.labs_count : 0;
        const isPresent = lecCount > 0;

        const dis = canEdit ? '' : 'disabled';
        html += `
          <tr class="${isPresent ? '' : 'table-warning'}">
            <td class="center">${s.order_index}</td>
            <td>${s.name_en}</td>
            <td>${s.code}</td>
            <td>${instNames}</td>
            <td class="center">${modeLabel}</td>
            <td class="center">
              <input type="number" class="form-control form-control-sm we-lec" ${dis}
                data-aid="${assignment ? assignment.id : ''}" data-pid="${periodId || ''}"
                value="${lecCount}" min="0" max="10" style="width:60px">
            </td>
            <td class="center">
              <input type="number" class="form-control form-control-sm we-lab" ${dis}
                data-aid="${assignment ? assignment.id : ''}" data-pid="${periodId || ''}"
                value="${labCount}" min="0" max="10" style="width:60px">
            </td>
            <td class="center">
              <input type="checkbox" class="we-quiz" ${dis}
                data-aid="${assignment ? assignment.id : ''}" data-pid="${periodId || ''}"
                ${entry && entry.quiz ? 'checked' : ''}>
            </td>
            <td class="center">
              <input type="checkbox" class="we-mid" ${dis}
                data-aid="${assignment ? assignment.id : ''}" data-pid="${periodId || ''}"
                ${entry && entry.midterm ? 'checked' : ''}>
            </td>
            <td>
              <input type="text" class="form-control form-control-sm we-notes" ${dis}
                data-aid="${assignment ? assignment.id : ''}" data-pid="${periodId || ''}"
                value="${entry ? (entry.notes || '') : ''}" placeholder="ملاحظات">
            </td>
            <td class="center">
              <span class="badge ${isPresent ? 'bg-success' : 'bg-secondary'}">${isPresent ? 'حاضر' : 'غائب'}</span>
            </td>
          </tr>`;
      }
      html += '</tbody></table>';
    }

    document.getElementById('we-content').innerHTML = html;
  },

  async saveAll() {
    const periodId = document.getElementById('we-period').value;
    const date = document.getElementById('we-date').value;

    if (!periodId) { alert('يرجى اختيار الأسبوع أولاً'); return; }

    const lecInputs = document.querySelectorAll('.we-lec');
    let saved = 0;

    for (const input of lecInputs) {
      const aid = input.dataset.aid;
      const pid = input.dataset.pid;
      if (!aid || !pid || pid !== periodId) continue;

      const labInput = document.querySelector(`.we-lab[data-aid="${aid}"][data-pid="${pid}"]`);
      const quizInput = document.querySelector(`.we-quiz[data-aid="${aid}"][data-pid="${pid}"]`);
      const midInput = document.querySelector(`.we-mid[data-aid="${aid}"][data-pid="${pid}"]`);
      const notesInput = document.querySelector(`.we-notes[data-aid="${aid}"][data-pid="${pid}"]`);

      await API.post('/weekly-entries', {
        assignment_id: parseInt(aid),
        period_id: parseInt(periodId),
        lectures_count: parseInt(input.value) || 0,
        labs_count: labInput ? parseInt(labInput.value) || 0 : 0,
        quiz: quizInput ? quizInput.checked : false,
        midterm: midInput ? midInput.checked : false,
        sim: false,
        test: false,
        notes: notesInput ? notesInput.value : '',
        date: date || null
      });
      saved++;
    }

    if (saved > 0) {
      alert(`تم حفظ ${saved} سجل`);
    } else {
      alert('لا توجد سجلات للحفظ');
    }
  },

  async copyLastWeek() {
    const periodId = document.getElementById('we-period').value;
    if (!periodId) { alert('اختر الأسبوع أولاً'); return; }
    const current = this.periods.find(p => p.id === parseInt(periodId));
    const prev = this.periods.find(p => p.week_number === current.week_number - 1);
    if (!prev) { alert('لا يوجد أسبوع سابق'); return; }
    const res = await API.post(`/weekly-entries/copy/${prev.id}/${periodId}`, {});
    alert(`تم نسخ ${res.copied} سجل من الأسبوع ${prev.week_number}`);
    this.load();
  }
};
