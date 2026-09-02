const InstructorsModule = {
  async render() {
    const canWrite = Auth.canWrite();
    const canDelete = Auth.canDelete();
    const instructors = await API.get('/instructors');
    const tas = await API.get('/teaching-assistants');
    let html = `
      <div class="row">
        <div class="col-md-6">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h4>الأساتذة</h4>
            ${canWrite ? '<button class="btn btn-primary" onclick="InstructorsModule.addInstructor()">إضافة أستاذ</button>' : ''}
          </div>
          <table class="table table-sm table-bordered">
            <thead><tr><th>اللقب</th><th>الاسم</th><th>المجمع</th><th>البريد</th>${canDelete ? '<th>حذف</th>' : ''}</tr></thead>
            <tbody>`;
    for (const i of instructors) {
      html += `<tr><td>${i.title}</td><td>${i.first_name} ${i.last_name}</td>
        <td>${i.campus_name ? `<span class="badge bg-info text-dark">${i.campus_name}</span>` : '&mdash;'}</td><td>${i.email || ''}</td>
        ${canDelete ? `<td><button class="btn btn-sm btn-danger" onclick="InstructorsModule.deleteInstructor(${i.id})">حذف</button></td>` : ''}</tr>`;
    }
    html += `</tbody></table></div>
        <div class="col-md-6">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h4>مساعدي التدريس</h4>
            ${canWrite ? '<button class="btn btn-success" onclick="InstructorsModule.addTA()">إضافة مساعد</button>' : ''}
          </div>
          <table class="table table-sm table-bordered">
            <thead><tr><th>الاسم</th><th>المجمع</th><th>البريد</th>${canDelete ? '<th>حذف</th>' : ''}</tr></thead>
            <tbody>`;
    for (const t of tas) {
      html += `<tr><td>${t.first_name} ${t.last_name}</td>
        <td>${t.campus_name ? `<span class="badge bg-info text-dark">${t.campus_name}</span>` : '&mdash;'}</td><td>${t.email || ''}</td>
        ${canDelete ? `<td><button class="btn btn-sm btn-danger" onclick="InstructorsModule.deleteTA(${t.id})">حذف</button></td>` : ''}</tr>`;
    }
    html += '</tbody></table></div></div>';
    document.getElementById('app-content').innerHTML = html;
  },

  async addInstructor() {
    const modalHtml = `
      <div class="modal show d-block" id="add-instructor-modal" tabindex="-1" style="background:rgba(0,0,0,0.5)">
        <div class="modal-dialog"><div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header"><h5 class="modal-title">إضافة أستاذ جديد</h5></div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">اللقب:</label>
              <select class="form-select" id="inst-title">
                <option value="أ.">أ.</option>
                <option value="د.">د.</option>
                <option value="م.">م.</option>
              </select>
            </div>
            ${!Auth.isScoped() ? `
            <div class="mb-3">
              <label class="form-label">المجمع:</label>
              <select class="form-select" id="inst-campus">
                <option value="">-- اختر المجمع --</option>
                ${CampusesModule.state.list.filter(c => c.is_active).map(c => `<option value="${c.id}"${c.id == Auth.currentCampusId() ? ' selected' : ''}>${c.name_ar}</option>`).join('')}
              </select>
            </div>` : ''}
            <div class="mb-3">
              <label class="form-label">الاسم الأول:</label>
              <input type="text" class="form-control" id="inst-first" placeholder="أدخل الاسم الأول">
            </div>
            <div class="mb-3">
              <label class="form-label">اسم العائلة:</label>
              <input type="text" class="form-control" id="inst-last" placeholder="أدخل اسم العائلة">
            </div>
            <div class="mb-3">
              <label class="form-label">البريد الإلكتروني:</label>
              <input type="email" class="form-control" id="inst-email" placeholder="example@university.edu">
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="document.getElementById('add-instructor-modal').remove()">إلغاء</button>
            <button class="btn btn-primary" onclick="InstructorsModule.saveInstructor()">حفظ</button>
          </div>
        </div></div>
      </div>`;
    document.getElementById('app-content').innerHTML += modalHtml;
  },

  async saveInstructor() {
    const title = document.getElementById('inst-title').value;
    const first = document.getElementById('inst-first').value.trim();
    const last = document.getElementById('inst-last').value.trim();
    const email = document.getElementById('inst-email').value.trim();
    if (!first || !last) { alert('يرجى إدخال الاسم الأول واسم العائلة'); return; }
    try {
      const campusEl = document.getElementById('inst-campus');
      await API.post('/instructors', { title, first_name: first, last_name: last, email, campus_id: campusEl && campusEl.value ? parseInt(campusEl.value) : undefined });
      document.getElementById('add-instructor-modal').remove();
      InstructorsModule.render();
    } catch (e) { alert(e.message); }
  },

  async addTA() {
    const modalHtml = `
      <div class="modal show d-block" id="add-ta-modal" tabindex="-1" style="background:rgba(0,0,0,0.5)">
        <div class="modal-dialog"><div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header"><h5 class="modal-title">إضافة مساعد تدريس جديد</h5></div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">الاسم الأول:</label>
              <input type="text" class="form-control" id="ta-first" placeholder="أدخل الاسم الأول">
            </div>
            ${!Auth.isScoped() ? `
            <div class="mb-3">
              <label class="form-label">المجمع:</label>
              <select class="form-select" id="ta-campus">
                <option value="">-- اختر المجمع --</option>
                ${CampusesModule.state.list.filter(c => c.is_active).map(c => `<option value="${c.id}"${c.id == Auth.currentCampusId() ? ' selected' : ''}>${c.name_ar}</option>`).join('')}
              </select>
            </div>` : ''}
            <div class="mb-3">
              <label class="form-label">اسم العائلة:</label>
              <input type="text" class="form-control" id="ta-last" placeholder="أدخل اسم العائلة">
            </div>
            <div class="mb-3">
              <label class="form-label">البريد الإلكتروني:</label>
              <input type="email" class="form-control" id="ta-email" placeholder="example@university.edu">
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="document.getElementById('add-ta-modal').remove()">إلغاء</button>
            <button class="btn btn-primary" onclick="InstructorsModule.saveTA()">حفظ</button>
          </div>
        </div></div>
      </div>`;
    document.getElementById('app-content').innerHTML += modalHtml;
  },

  async saveTA() {
    const first = document.getElementById('ta-first').value.trim();
    const last = document.getElementById('ta-last').value.trim();
    const email = document.getElementById('ta-email').value.trim();
    if (!first || !last) { alert('يرجى إدخال الاسم الأول واسم العائلة'); return; }
    try {
      const campusEl = document.getElementById('ta-campus');
      await API.post('/teaching-assistants', { first_name: first, last_name: last, email, campus_id: campusEl && campusEl.value ? parseInt(campusEl.value) : undefined });
      document.getElementById('add-ta-modal').remove();
      InstructorsModule.render();
    } catch (e) { alert(e.message); }
  },

  async deleteInstructor(id) {
    if (confirm('هل أنت متأكد؟')) { await API.del(`/instructors/${id}`); InstructorsModule.render(); }
  },

  async deleteTA(id) {
    if (confirm('هل أنت متأكد؟')) { await API.del(`/teaching-assistants/${id}`); InstructorsModule.render(); }
  }
};
