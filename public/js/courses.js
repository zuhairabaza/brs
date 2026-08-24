const CoursesModule = {
  async render() {
    const courses = await API.get('/courses');
    const canWrite = Auth.canWrite();
    const canDelete = Auth.canDelete();
    let html = `
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4>بنك المقررات</h4>
        <div>
          <input type="text" id="course-search" class="form-control d-inline-block" style="width:250px" placeholder="بحث..." oninput="CoursesModule.search()">
          ${canWrite ? '<button class="btn btn-primary me-2" onclick="CoursesModule.showAdd()">إضافة مقرر</button>' : ''}
        </div>
      </div>
      <table class="table table-sm table-bordered table-hover" id="courses-table">
        <thead><tr><th>الرمز</th><th>اسم المادة (عربي)</th><th>اسم المادة (إنجليزي)</th><th>ساعات نظري</th><th>ساعات عملي</th><th>له معمل؟</th>${canWrite ? '<th>إجراءات</th>' : ''}</tr></thead>
        <tbody>`;
    for (const c of courses) {
      html += `<tr>
        <td>${c.code}</td>
        <td>${c.name_ar}</td>
        <td>${c.name_en}</td>
        <td class="center">${c.theory_hours}</td>
        <td class="center">${c.lab_hours}</td>
        <td class="center">${c.has_lab ? '<span class="badge-check">نعم</span>' : 'لا'}</td>
        ${canWrite ? `<td>
          <button class="btn btn-sm btn-warning" onclick='CoursesModule.showEdit(${JSON.stringify(c)})'>تعديل</button>
          ${canDelete ? `<button class="btn btn-sm btn-danger" onclick="CoursesModule.deleteCourse(${c.id})">حذف</button>` : ''}
        </td>` : ''}
      </tr>`;
    }
    html += '</tbody></table>';
    document.getElementById('app-content').innerHTML = html;
  },

  async search() {
    const q = document.getElementById('course-search').value;
    const courses = await API.get(`/courses?search=${encodeURIComponent(q)}`);
    const canWrite = Auth.canWrite();
    const canDelete = Auth.canDelete();
    const tbody = document.querySelector('#courses-table tbody');
    tbody.innerHTML = courses.map(c => `
      <tr>
        <td>${c.code}</td>
        <td>${c.name_ar}</td>
        <td>${c.name_en}</td>
        <td class="center">${c.theory_hours}</td>
        <td class="center">${c.lab_hours}</td>
        <td class="center">${c.has_lab ? '<span class="badge-check">نعم</span>' : 'لا'}</td>
        ${canWrite ? `<td>
          <button class="btn btn-sm btn-warning" onclick='CoursesModule.showEdit(${JSON.stringify(c)})'>تعديل</button>
          ${canDelete ? `<button class="btn btn-sm btn-danger" onclick="CoursesModule.deleteCourse(${c.id})">حذف</button>` : ''}
        </td>` : ''}
      </tr>
    `).join('');
  },

  showAdd() {
    document.getElementById('app-content').innerHTML += `
      <div class="modal show d-block" tabindex="-1" style="background:rgba(0,0,0,0.5)">
        <div class="modal-dialog"><div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header"><h5 class="modal-title">إضافة مقرر جديد</h5></div>
          <div class="modal-body">
            <div class="mb-2"><label>الرمز:</label><input class="form-control" id="c-code"></div>
            <div class="mb-2"><label>اسم عربي:</label><input class="form-control" id="c-namear"></div>
            <div class="mb-2"><label>اسم إنجليزي:</label><input class="form-control" id="c-nameen"></div>
            <div class="mb-2"><label>ساعات نظري:</label><input type="number" class="form-control" id="c-theory" value="3"></div>
            <div class="mb-2"><label>ساعات عملي:</label><input type="number" class="form-control" id="c-lab" value="0"></div>
            <div class="mb-2"><label><input type="checkbox" id="c-haslab"> له معمل؟</label></div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="CoursesModule.render()">إلغاء</button>
            <button class="btn btn-primary" onclick="CoursesModule.save()">حفظ</button>
          </div>
        </div></div>
      </div>`;
  },

  showEdit(c) {
    document.getElementById('app-content').innerHTML += `
      <div class="modal show d-block" tabindex="-1" style="background:rgba(0,0,0,0.5)">
        <div class="modal-dialog"><div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header"><h5 class="modal-title">تعديل المقرر</h5></div>
          <div class="modal-body">
            <input type="hidden" id="c-id" value="${c.id}">
            <div class="mb-2"><label>الرمز:</label><input class="form-control" id="c-code" value="${c.code}"></div>
            <div class="mb-2"><label>اسم عربي:</label><input class="form-control" id="c-namear" value="${c.name_ar}"></div>
            <div class="mb-2"><label>اسم إنجليزي:</label><input class="form-control" id="c-nameen" value="${c.name_en}"></div>
            <div class="mb-2"><label>ساعات نظري:</label><input type="number" class="form-control" id="c-theory" value="${c.theory_hours}"></div>
            <div class="mb-2"><label>ساعات عملي:</label><input type="number" class="form-control" id="c-lab" value="${c.lab_hours}"></div>
            <div class="mb-2"><label><input type="checkbox" id="c-haslab" ${c.has_lab ? 'checked' : ''}> له معمل؟</label></div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="CoursesModule.render()">إلغاء</button>
            <button class="btn btn-primary" onclick="CoursesModule.update()">تحديث</button>
          </div>
        </div></div>
      </div>`;
  },

  async save() {
    const data = {
      code: document.getElementById('c-code').value,
      name_ar: document.getElementById('c-namear').value,
      name_en: document.getElementById('c-nameen').value,
      theory_hours: parseInt(document.getElementById('c-theory').value) || 0,
      lab_hours: parseInt(document.getElementById('c-lab').value) || 0,
      has_lab: document.getElementById('c-haslab').checked
    };
    await API.post('/courses', data);
    CoursesModule.render();
  },

  async update() {
    const id = document.getElementById('c-id').value;
    const data = {
      code: document.getElementById('c-code').value,
      name_ar: document.getElementById('c-namear').value,
      name_en: document.getElementById('c-nameen').value,
      theory_hours: parseInt(document.getElementById('c-theory').value) || 0,
      lab_hours: parseInt(document.getElementById('c-lab').value) || 0,
      has_lab: document.getElementById('c-haslab').checked
    };
    await API.put(`/courses/${id}`, data);
    CoursesModule.render();
  },

  async deleteCourse(id) {
    if (confirm('هل أنت متأكد من حذف المقرر؟')) {
      await API.del(`/courses/${id}`);
      CoursesModule.render();
    }
  }
};
