const CohortsModule = {
  async render() {
    const canWrite = Auth.canWrite();
    const cohorts = await API.get('/cohorts');
    let html = `
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4>الدفعات</h4>
        ${canWrite ? '<button class="btn btn-primary" onclick="CohortsModule.showAdd()">إنشاء دفعة جديدة</button>' : ''}
      </div>`;
    for (const c of cohorts) {
      const schedule = await API.get(`/cohorts/${c.id}/schedule`);
      html += `
        <div class="card mb-2">
          <div class="card-header d-flex justify-content-between">
            <strong>${c.name}</strong>
            <span>${c.dept_name_ar} - المستوى ${c.level_number}</span>
          </div>
          <div class="card-body p-2">
            <table class="table table-sm table-bordered mb-0">
              <thead><tr><th>الترتيب</th><th>المادة</th><th>الرمز</th></tr></thead>
              <tbody>`;
      for (const s of schedule) {
        html += `<tr><td class="center">${s.order_index}</td><td>${s.name_en}</td><td>${s.code}</td></tr>`;
      }
      html += `</tbody></table></div></div>`;
    }
    document.getElementById('app-content').innerHTML = html;
  },

  async showAdd() {
    const plans = await API.get('/curriculum-plans');
    const planOptions = plans.length === 0
      ? '<option value="">-- لا توجد خطط دراسية --</option>'
      : '<option value="">-- اختر الخطة الدراسية --</option>' +
        plans.map(p => `<option value="${p.id}">${p.dept_name_ar} - المستوى ${p.level_number} (${p.version_year} / الفصل ${p.semester})</option>`).join('');

    const currentYear = new Date().getFullYear();
    const modalHtml = `
      <div class="modal show d-block" id="add-cohort-modal" tabindex="-1" style="background:rgba(0,0,0,0.5)">
        <div class="modal-dialog"><div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header"><h5 class="modal-title">إنشاء دفعة جديدة</h5></div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">الخطة الدراسية:</label>
              <select class="form-select" id="ch-plan">${planOptions}</select>
            </div>
            <div class="mb-3">
              <label class="form-label">اسم الدفعة:</label>
              <input type="text" class="form-control" id="ch-name" placeholder="مثل: CS2, IS1">
            </div>
            <div class="mb-3">
              <label class="form-label">السنة الأكاديمية:</label>
              <input type="number" class="form-control" id="ch-year" value="${currentYear}" min="2020" max="2050">
            </div>
            <div class="mb-3">
              <label class="form-label">الفصل:</label>
              <select class="form-select" id="ch-semester">
                <option value="1">الفصل الأول</option>
                <option value="2">الفصل الثاني</option>
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="document.getElementById('add-cohort-modal').remove()">إلغاء</button>
            <button class="btn btn-primary" onclick="CohortsModule.saveCohort()" ${plans.length === 0 ? 'disabled' : ''}>إنشاء</button>
          </div>
        </div></div>
      </div>`;

    document.getElementById('app-content').innerHTML += modalHtml;
  },

  async saveCohort() {
    const planId = document.getElementById('ch-plan').value;
    const name = document.getElementById('ch-name').value.trim();
    const year = document.getElementById('ch-year').value;
    const sem = document.getElementById('ch-semester').value;

    if (!planId) { alert('يرجى اختيار الخطة الدراسية'); return; }
    if (!name) { alert('يرجى إدخال اسم الدفعة'); return; }

    try {
      await API.post('/cohorts', {
        plan_id: parseInt(planId),
        name,
        academic_year: parseInt(year),
        semester: parseInt(sem)
      });
      document.getElementById('add-cohort-modal').remove();
      CohortsModule.render();
    } catch (e) { alert(e.message); }
  }
};
