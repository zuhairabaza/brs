const CurriculumPlansModule = {
  departments: [],
  colleges: [],
  levelNames: {
    1: 'الأول', 2: 'الثاني', 3: 'الثالث', 4: 'الرابع', 5: 'الخامس'
  },
  semesterNames: {
    1: 'الأول', 2: 'الثاني', 3: 'الثالث', 4: 'الرابع', 5: 'الخامس',
    6: 'السادس', 7: 'السابع', 8: 'الثامن', 9: 'التاسع', 10: 'العاشر'
  },

  async render() {
    const isAdmin = Auth.isAdmin();
    const prevYear = document.getElementById('plan-filter-year')?.value || '';
    const prevCollege = document.getElementById('plan-filter-college')?.value || '';
    const prevDept = document.getElementById('plan-filter-dept')?.value || '';
    const prevLevel = document.getElementById('plan-filter-level')?.value || '';
    const prevSemester = document.getElementById('plan-filter-semester')?.value || '';
    const [departments, colleges, plans, years] = await Promise.all([
      API.get('/departments'),
      API.get('/colleges'),
      API.get('/curriculum-plans'),
      API.get('/academic-calendar/years').catch(() => [])
    ]);
    this.departments = departments;
    this.colleges = colleges;
    this.academicYears = years;

    // Cascading filters applied on the fetched list
    let filtered = plans;
    if (prevYear) {
      // Plan belongs to an academic year when its approval year falls within that year's span
      const y = years.find(v => v.id == prevYear);
      if (y) {
        const startY = new Date(y.start_date).getFullYear();
        const endY = new Date(y.end_date).getFullYear();
        filtered = filtered.filter(p => p.version_year >= startY && p.version_year <= endY);
      }
    }
    if (prevCollege) {
      const deptIds = departments.filter(d => d.college_id == prevCollege).map(d => d.id);
      filtered = filtered.filter(p => deptIds.includes(p.department_id));
    }
    if (prevDept) filtered = filtered.filter(p => String(p.department_id) === prevDept);
    if (prevLevel) filtered = filtered.filter(p => String(p.level_id) === prevLevel);
    if (prevSemester) filtered = filtered.filter(p => String(p.semester) === prevSemester);

    const collegeDepts = prevCollege ? departments.filter(d => d.college_id == prevCollege) : departments;

    let html = `
      <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <div>
          <h4 class="mb-1">الخطط الدراسية</h4>
          <span class="badge bg-info text-dark">&#127963; موحّدة وتُطبّق تلقائياً على جميع المجمعات</span>
          <div class="text-muted small mt-1">تُسنَد الخطة مرة واحدة لكل قسم ومستوى وفصل وتشمل المقررات نفسها في كل المجمعات</div>
        </div>
        <div class="d-flex gap-2 align-items-center flex-wrap">
          <select class="form-select form-select-sm" style="width:170px" id="plan-filter-year" onchange="CurriculumPlansModule.applyFilter()">
            <option value="">-- كل الأعوام الدراسية --</option>
            ${years.map(y => `<option value="${y.id}" ${String(y.id) === prevYear ? 'selected' : ''}>${y.name_ar}${y.is_active ? ' (العام الحالي)' : ''}</option>`).join('')}
          </select>
          <select class="form-select form-select-sm" style="width:150px" id="plan-filter-college" onchange="CurriculumPlansModule.applyCollegeFilter()">
            <option value="">كل الكليات</option>
            ${colleges.map(c => `<option value="${c.id}" ${String(c.id) === prevCollege ? 'selected' : ''}>${c.name_ar}</option>`).join('')}
          </select>
          <select class="form-select form-select-sm" style="width:170px" id="plan-filter-dept" onchange="CurriculumPlansModule.applyFilter()">
            <option value="">كل الأقسام</option>
            ${collegeDepts.map(d => `<option value="${d.id}" ${String(d.id) === prevDept ? 'selected' : ''}>${d.name_ar}</option>`).join('')}
          </select>
          <select class="form-select form-select-sm" style="width:140px" id="plan-filter-level" onchange="CurriculumPlansModule.applyFilter()">
            <option value="">كل المستويات</option>
            ${[1,2,3,4,5].map(n => `<option value="${n}" ${String(n) === prevLevel ? 'selected' : ''}>المستوى ${this.levelNames[n]}</option>`).join('')}
          </select>
          <select class="form-select form-select-sm" style="width:140px" id="plan-filter-semester" onchange="CurriculumPlansModule.applyFilter()">
            <option value="">كل الفصول</option>
            ${[1,2,3,4,5,6,7,8,9,10].map(n => `<option value="${n}" ${String(n) === prevSemester ? 'selected' : ''}>الفصل ${this.semesterNames[n]}</option>`).join('')}
          </select>
          ${isAdmin ? '<button class="btn btn-primary btn-sm" onclick="CurriculumPlansModule.showAdd()">إضافة خطة</button>' : ''}
        </div>
      </div>`;

    if (filtered.length === 0) {
      html += '<div class="alert alert-info">لا توجد خطط دراسية بعد</div>';
    } else {
      html += `
        <table class="table table-sm table-bordered table-hover" id="plans-table">
          <thead>
            <tr>
              <th>القسم</th>
              <th>المستوى</th>
              <th>سنة الاعتماد</th>
              <th>الفصل</th>
              <th>عدد المقررات</th>
              ${isAdmin ? '<th>إجراءات</th>' : ''}
            </tr>
          </thead>
          <tbody>`;

      for (const p of filtered) {
        const courses = await API.get(`/curriculum-plans/${p.id}/courses`);
        const levelName = this.levelNames[p.level_number] || p.level_number;
        const semesterName = this.semesterNames[p.semester] || p.semester;
        html += `
          <tr>
            <td>${p.dept_name_ar} (${p.dept_code})</td>
            <td class="center">المستوى ${levelName}</td>
            <td class="center">${p.version_year}</td>
            <td class="center">الفصل ${semesterName}</td>
            <td class="center"><span class="badge bg-info">${courses.length}</span></td>
            ${isAdmin ? `<td>
              <button class="btn btn-sm btn-info text-white" onclick="CurriculumPlansModule.showCourses(${p.id}, '${p.dept_name_ar} - المستوى ${levelName}')">المقررات</button>
              <button class="btn btn-sm btn-warning" onclick='CurriculumPlansModule.showEdit(${JSON.stringify(p).replace(/'/g, "&#39;")})'>تعديل</button>
              <button class="btn btn-sm btn-danger" onclick="CurriculumPlansModule.deletePlan(${p.id})">حذف</button>
            </td>` : ''}
          </tr>`;
      }
      html += '</tbody></table>';
    }

    document.getElementById('app-content').innerHTML = html;
  },

  applyFilter() {
    CurriculumPlansModule.render();
  },

  // Refresh the department options based on the selected college, then re-filter
  applyCollegeFilter() {
    const collegeId = document.getElementById('plan-filter-college')?.value || '';
    const deptSel = document.getElementById('plan-filter-dept');
    if (deptSel) {
      const currentVal = deptSel.value;
      const depts = collegeId ? this.departments.filter(d => d.college_id == collegeId) : this.departments;
      deptSel.innerHTML = '<option value="">كل الأقسام</option>' + depts.map(d => `<option value="${d.id}">${d.name_ar}</option>`).join('');
      if (currentVal && depts.find(d => d.id == currentVal)) deptSel.value = currentVal;
    }
    this.applyFilter();
  },

  filterDepts(collegeId, selectId) {
    const sel = document.getElementById(selectId);
    if (!sel) return;
    const currentVal = sel.value;
    const filtered = collegeId ? this.departments.filter(d => d.college_id == collegeId) : this.departments;
    sel.innerHTML = filtered.map(d => `<option value="${d.id}">${d.name_ar} (${d.code})</option>`).join('');
    if (currentVal && filtered.find(d => d.id == currentVal)) sel.value = currentVal;
  },

  showAdd() {
    const collegeOptions = `<option value="">-- اختر الكلية --</option>` +
      this.colleges.map(c => `<option value="${c.id}">${c.name_ar} (${c.code})</option>`).join('');
    const levelOptions = [1,2,3,4,5].map(n => `<option value="${n}">المستوى ${this.levelNames[n]}</option>`).join('');
    const semesterOptions = [1,2,3,4,5,6,7,8,9,10].map(n => `<option value="${n}">الفصل ${this.semesterNames[n]}</option>`).join('');
    const currentYear = new Date().getFullYear();

    document.getElementById('app-content').innerHTML += `
      <div class="modal show d-block" tabindex="-1" style="background:rgba(0,0,0,0.5)">
        <div class="modal-dialog"><div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header"><h5 class="modal-title">إضافة خطة دراسية جديدة</h5></div>
          <div class="modal-body">
            <div class="alert alert-info py-1 px-2 small mb-2">&#127963; الخطة موحّدة لكل المجمعات وتُطبَّق تلقائياً على دفعاتها مع نفس المقررات.</div>
            <div class="mb-2"><label>الكلية:</label>
              <select class="form-select" id="cp-college" onchange="CurriculumPlansModule.filterDepts(this.value,'cp-dept')">${collegeOptions}</select>
            </div>
            <div class="mb-2"><label>القسم:</label>
              <select class="form-select" id="cp-dept"><option value="">-- اختر الكلية أولاً --</option></select>
            </div>
            <div class="mb-2"><label>المستوى:</label>
              <select class="form-select" id="cp-level">${levelOptions}</select>
            </div>
            <div class="mb-2"><label>سنة الاعتماد:</label>
              <input type="number" class="form-control" id="cp-year" value="${currentYear}">
            </div>
            <div class="mb-2"><label>الفصل:</label>
              <select class="form-select" id="cp-semester">${semesterOptions}</select>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="CurriculumPlansModule.render()">إلغاء</button>
            <button class="btn btn-primary" onclick="CurriculumPlansModule.save()">حفظ</button>
          </div>
        </div></div>
      </div>`;
  },

  showEdit(p) {
    const dept = this.departments.find(d => d.id === p.department_id);
    const selectedCollegeId = dept ? dept.college_id : '';
    const collegeOptions = `<option value="">-- اختر الكلية --</option>` +
      this.colleges.map(c =>
        `<option value="${c.id}" ${c.id == selectedCollegeId ? 'selected' : ''}>${c.name_ar} (${c.code})</option>`
      ).join('');
    const filteredDepts = selectedCollegeId ? this.departments.filter(d => d.college_id == selectedCollegeId) : this.departments;
    const deptOptions = filteredDepts.map(d =>
      `<option value="${d.id}" ${d.id === p.department_id ? 'selected' : ''}>${d.name_ar} (${d.code})</option>`
    ).join('');
    const levelOptions = [1,2,3,4,5].map(n =>
      `<option value="${n}" ${n === p.level_number ? 'selected' : ''}>المستوى ${this.levelNames[n]}</option>`
    ).join('');
    const semesterOptions = [1,2,3,4,5,6,7,8,9,10].map(n =>
      `<option value="${n}" ${n === p.semester ? 'selected' : ''}>الفصل ${this.semesterNames[n]}</option>`
    ).join('');

    document.getElementById('app-content').innerHTML += `
      <div class="modal show d-block" tabindex="-1" style="background:rgba(0,0,0,0.5)">
        <div class="modal-dialog"><div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header"><h5 class="modal-title">تعديل الخطة الدراسية</h5></div>
          <div class="modal-body">
            <div class="alert alert-info py-1 px-2 small mb-2">&#127963; تعديل الخطة يظهر في كل المجمعات ودفعاتها بنفس المقررات.</div>
            <input type="hidden" id="cp-id" value="${p.id}">
            <div class="mb-2"><label>الكلية:</label>
              <select class="form-select" id="cp-college" onchange="CurriculumPlansModule.filterDepts(this.value,'cp-dept')">${collegeOptions}</select>
            </div>
            <div class="mb-2"><label>القسم:</label>
              <select class="form-select" id="cp-dept">${deptOptions}</select>
            </div>
            <div class="mb-2"><label>المستوى:</label>
              <select class="form-select" id="cp-level">${levelOptions}</select>
            </div>
            <div class="mb-2"><label>سنة الاعتماد:</label>
              <input type="number" class="form-control" id="cp-year" value="${p.version_year}">
            </div>
            <div class="mb-2"><label>الفصل:</label>
              <select class="form-select" id="cp-semester">${semesterOptions}</select>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="CurriculumPlansModule.render()">إلغاء</button>
            <button class="btn btn-primary" onclick="CurriculumPlansModule.update()">تحديث</button>
          </div>
        </div></div>
      </div>`;
  },

  async save() {
    const data = {
      department_id: parseInt(document.getElementById('cp-dept').value),
      level_id: parseInt(document.getElementById('cp-level').value),
      version_year: parseInt(document.getElementById('cp-year').value),
      semester: parseInt(document.getElementById('cp-semester').value)
    };
    if (!data.department_id || !data.level_id || !data.version_year) {
      alert('يرجى ملء جميع الحقول المطلوبة');
      return;
    }
    try {
      await API.post('/curriculum-plans', data);
      CurriculumPlansModule.render();
    } catch (e) { alert(e.message); }
  },

  async update() {
    const id = document.getElementById('cp-id').value;
    const data = {
      department_id: parseInt(document.getElementById('cp-dept').value),
      level_id: parseInt(document.getElementById('cp-level').value),
      version_year: parseInt(document.getElementById('cp-year').value),
      semester: parseInt(document.getElementById('cp-semester').value)
    };
    try {
      await API.put(`/curriculum-plans/${id}`, data);
      CurriculumPlansModule.render();
    } catch (e) { alert(e.message); }
  },

  async deletePlan(id) {
    if (confirm('هل أنت متأكد من حذف هذه الخطة الدراسية؟ سيتم حذف جميع المقررات المرتبطة بها أيضاً.')) {
      try {
        await API.del(`/curriculum-plans/${id}`);
        CurriculumPlansModule.render();
      } catch (e) { alert(e.message); }
    }
  },

  async showCourses(planId, planLabel) {
    const courses = await API.get(`/curriculum-plans/${planId}/courses`);
    const isAdmin = Auth.isAdmin();

    let html = `
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4>مقررات الخطة: ${planLabel}</h4>
        <div>
          ${isAdmin ? `<button class="btn btn-success btn-sm" onclick="CurriculumPlansModule.showAddCourse(${planId})">إضافة مقرر</button>` : ''}
          <button class="btn btn-secondary btn-sm" onclick="CurriculumPlansModule.render()">العودة للقائمة</button>
        </div>
      </div>`;

    if (courses.length === 0) {
      html += '<div class="alert alert-info">لا توجد مقررات في هذه الخطة بعد</div>';
    } else {
      html += `
        <table class="table table-sm table-bordered table-hover">
          <thead>
            <tr>
              <th>الرمز</th>
              <th>اسم المقرر</th>
              <th class="center">الساعات</th>
              <th class="center">النوع</th>
              ${isAdmin ? '<th class="center">إجراءات</th>' : ''}
            </tr>
          </thead>
          <tbody>`;
      for (const c of courses) {
        const typeLabel = c.course_type === 'both' ? 'نظري + عملي' : c.course_type === 'lab' ? 'عملي' : 'نظري';
        html += `
          <tr>
            <td>${c.code}</td>
            <td>${c.name_en}</td>
            <td class="center">${c.credits}</td>
            <td class="center">${typeLabel}</td>
            ${isAdmin ? `<td class="center">
              <button class="btn btn-sm btn-danger" onclick="CurriculumPlansModule.removeCourse(${planId},${c.id})">حذف</button>
            </td>` : ''}
          </tr>`;
      }
      html += '</tbody></table>';
    }

    document.getElementById('app-content').innerHTML = html;
  },

  async showAddCourse(planId) {
    const courses = await API.get(`/curriculum-plans/${planId}/available-courses`);
    
    const courseOptions = courses.length === 0
      ? '<option value="">-- لا توجد مقررات متاحة --</option>'
      : '<option value="">-- اختر المقرر --</option>' + courses.map(c => `<option value="${c.id}">${c.code} - ${c.name_en}</option>`).join('');

    const modalHtml = `
      <div class="modal show d-block" id="add-course-modal" tabindex="-1" style="background:rgba(0,0,0,0.5)">
        <div class="modal-dialog"><div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header"><h5 class="modal-title">إضافة مقرر للخطة</h5></div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">اختر المقرر:</label>
              <select class="form-select" id="ac-course">${courseOptions}</select>
            </div>
            <div class="mb-3">
              <label class="form-label">الساعات المعتمدة:</label>
              <input type="number" class="form-control" id="ac-credits" value="3" min="1" max="10">
            </div>
            <div class="mb-3">
              <label class="form-label">نوع المقرر:</label>
              <select class="form-select" id="ac-type">
                <option value="both">نظري + عملي</option>
                <option value="theory">نظري</option>
                <option value="lab">عملي</option>
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="document.getElementById('add-course-modal').remove()">إلغاء</button>
            <button class="btn btn-primary" onclick="CurriculumPlansModule.saveCourse(${planId})" ${courses.length === 0 ? 'disabled' : ''}>إضافة</button>
          </div>
        </div></div>
      </div>`;

    document.getElementById('app-content').innerHTML += modalHtml;
  },

  async saveCourse(planId) {
    const courseId = document.getElementById('ac-course').value;
    const credits = document.getElementById('ac-credits').value;
    const type = document.getElementById('ac-type').value;
    
    if (!courseId) { alert('يرجى اختيار مقرر'); return; }
    
    try {
      await API.post(`/curriculum-plans/${planId}/courses`, {
        course_id: parseInt(courseId),
        credits: parseInt(credits) || 3,
        course_type: type
      });
      document.getElementById('add-course-modal').remove();
      const plan = await API.get(`/curriculum-plans/${planId}`);
      const dept = this.departments.find(d => d.id === plan.department_id);
      const levelName = this.levelNames[plan.level_number] || plan.level_number;
      const label = `${dept ? dept.name_ar : ''} - المستوى ${levelName}`;
      CurriculumPlansModule.showCourses(planId, label);
    } catch (e) { alert(e.message); }
  },

  async removeCourse(planId, pcId) {
    if (confirm('هل أنت متأكد من حذف هذا المقرر من الخطة؟')) {
      try {
        await API.del(`/curriculum-plans/${planId}/courses/${pcId}`);
        const plan = await API.get(`/curriculum-plans/${planId}`);
        const dept = this.departments.find(d => d.id === plan.department_id);
        const levelName = this.levelNames[plan.level_number] || plan.level_number;
        const label = `${dept ? dept.name_ar : ''} - المستوى ${levelName}`;
        CurriculumPlansModule.showCourses(planId, label);
      } catch (e) { alert(e.message); }
    }
  }
};
