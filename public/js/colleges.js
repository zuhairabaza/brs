const CollegesModule = {
  async render() {
    const colleges = await API.get('/colleges');
    const departments = await API.get('/departments');
    const canWrite = Auth.canWrite();
    const canDelete = Auth.canDelete();
    let html = `
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4>الكليات والأقسام</h4>
        ${canDelete ? '<button class="btn btn-primary" onclick="CollegesModule.showAddCollege()">إضافة كلية</button>' : ''}
      </div>`;
    for (const c of colleges) {
      const depts = departments.filter(d => d.college_id === c.id);
      html += `
        <div class="card mb-3">
          <div class="card-header bg-primary text-white d-flex justify-content-between">
            <span>${c.name_ar} (${c.code})</span>
            <div>
              ${canDelete ? `<button class="btn btn-sm btn-light" onclick="CollegesModule.showAddDept(${c.id})">إضافة قسم</button>` : ''}
              ${canDelete ? `<button class="btn btn-sm btn-danger" onclick="CollegesModule.deleteCollege(${c.id})">حذف</button>` : ''}
            </div>
          </div>
          <div class="card-body">
            <table class="table table-sm table-bordered">
              <thead><tr><th>اسم القسم</th><th>الرمز</th>${canDelete ? '<th>إجراءات</th>' : ''}</tr></thead>
              <tbody>`;
      for (const d of depts) {
        html += `<tr>
          <td>${d.name_ar}</td>
          <td>${d.code}</td>
          ${canDelete ? `<td><button class="btn btn-sm btn-danger" onclick="CollegesModule.deleteDept(${d.id})">حذف</button></td>` : ''}
        </tr>`;
      }
      html += `</tbody></table></div></div>`;
    }
    document.getElementById('app-content').innerHTML = html;
  },

  showAddCollege() {
    const modalHtml = `
      <div class="modal show d-block" id="add-college-modal" tabindex="-1" style="background:rgba(0,0,0,0.5)">
        <div class="modal-dialog"><div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header"><h5 class="modal-title">إضافة كلية جديدة</h5></div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">اسم الكلية (عربي):</label>
              <input type="text" class="form-control" id="col-name-ar" placeholder="أدخل اسم الكلية بالعربية">
            </div>
            <div class="mb-3">
              <label class="form-label">اسم الكلية (إنجليزي):</label>
              <input type="text" class="form-control" id="col-name-en" placeholder="Enter college name in English">
            </div>
            <div class="mb-3">
              <label class="form-label">رمز الكلية:</label>
              <input type="text" class="form-control" id="col-code" placeholder="مثل: CS, IS">
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="document.getElementById('add-college-modal').remove()">إلغاء</button>
            <button class="btn btn-primary" onclick="CollegesModule.saveCollege()">حفظ</button>
          </div>
        </div></div>
      </div>`;
    document.getElementById('app-content').innerHTML += modalHtml;
  },

  async saveCollege() {
    const nameAr = document.getElementById('col-name-ar').value.trim();
    const nameEn = document.getElementById('col-name-en').value.trim();
    const code = document.getElementById('col-code').value.trim();
    if (!nameAr || !nameEn || !code) { alert('يرجى ملء جميع الحقول'); return; }
    try {
      await API.post('/colleges', { name_ar: nameAr, name_en: nameEn, code, university_id: 1 });
      document.getElementById('add-college-modal').remove();
      CollegesModule.render();
    } catch (e) { alert(e.message); }
  },

  showAddDept(collegeId) {
    const modalHtml = `
      <div class="modal show d-block" id="add-dept-modal" tabindex="-1" style="background:rgba(0,0,0,0.5)">
        <div class="modal-dialog"><div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header"><h5 class="modal-title">إضافة قسم جديد</h5></div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">اسم القسم (عربي):</label>
              <input type="text" class="form-control" id="dept-name-ar" placeholder="أدخل اسم القسم بالعربية">
            </div>
            <div class="mb-3">
              <label class="form-label">اسم القسم (إنجليزي):</label>
              <input type="text" class="form-control" id="dept-name-en" placeholder="Enter department name in English">
            </div>
            <div class="mb-3">
              <label class="form-label">رمز القسم:</label>
              <input type="text" class="form-control" id="dept-code" placeholder="مثل: CS, IS">
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="document.getElementById('add-dept-modal').remove()">إلغاء</button>
            <button class="btn btn-primary" onclick="CollegesModule.saveDept(${collegeId})">حفظ</button>
          </div>
        </div></div>
      </div>`;
    document.getElementById('app-content').innerHTML += modalHtml;
  },

  async saveDept(collegeId) {
    const nameAr = document.getElementById('dept-name-ar').value.trim();
    const nameEn = document.getElementById('dept-name-en').value.trim();
    const code = document.getElementById('dept-code').value.trim();
    if (!nameAr || !nameEn || !code) { alert('يرجى ملء جميع الحقول'); return; }
    try {
      await API.post('/departments', { name_ar: nameAr, name_en: nameEn, code, college_id: collegeId });
      document.getElementById('add-dept-modal').remove();
      CollegesModule.render();
    } catch (e) { alert(e.message); }
  },

  deleteCollege(id) {
    if (confirm('هل أنت متأكد من حذف الكلية؟')) {
      API.del(`/colleges/${id}`).then(() => CollegesModule.render()).catch(e => alert(e.message));
    }
  },

  deleteDept(id) {
    if (confirm('هل أنت متأكد من حذف القسم؟')) {
      API.del(`/departments/${id}`).then(() => CollegesModule.render()).catch(e => alert(e.message));
    }
  }
};
