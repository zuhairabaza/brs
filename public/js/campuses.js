const CampusesModule = {

  state: { list: [], campus_id: null },

  async refresh() {
    const res = await API.get('/campuses');
    this.state.list = res || [];
    const selected = Auth.isScoped() ? Auth.getCampusId() : Auth.currentCampusId();
    const exists = this.state.list.some(c => c.id == selected);
    this.state.campus_id = exists ? Number(selected) : null;
  },

  async renderFilterBar() {
    const el = document.getElementById('campus-filter');
    if (!el) return;
    try {
      if (this.state.list.length === 0) await this.refresh();
    } catch (e) {
      el.innerHTML = '';
      return;
    }
    const role = Auth.getRole();

    if (role === 'coordinator') {
      const me = this.state.list.find(c => c.id == Auth.getCampusId());
      el.className = 'campus-filter ms-2';
      el.innerHTML = `<span class="campus-lock-badge" title="مجمعك المحدد تلقائياً">
        <span class="campus-lock-icon">&#128274;</span> ${me ? me.name_ar : '—'}
      </span>`;
      return;
    }

    if (role !== 'admin' && role !== 'viewer' && role !== 'dean') { el.innerHTML = ''; return; }

    el.className = 'campus-filter ms-2';
    let options = '<option value="">كل المجمعات</option>';
    for (const c of this.state.list) {
      if (!c.is_active) continue;
      options += `<option value="${c.id}"${c.id == this.state.campus_id ? ' selected' : ''}>${c.name_ar}</option>`;
    }
    el.innerHTML = `<div class="input-group input-group-sm campus-filter-group">
      <span class="input-group-text campus-filter-label">&#127963;</span>
      <select class="form-select form-select-sm campus-filter-select" onchange="CampusesModule.selectCampus(this.value)">
        ${options}
      </select>
    </div>`;
  },

  async selectCampus(id) {
    this.state.campus_id = id ? Number(id) : null;
    Auth.setCampusId(this.state.campus_id);
    const hash = window.location.hash.slice(1) || 'dashboard';
    if (App.routes[hash]) App.routes[hash].handler();
    else App.navigate();
    await this.renderFilterBar();
  },

  async render() {
    const el = document.getElementById('app-content');
    const canWrite = Auth.canWrite();
    el.innerHTML = `
      <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
        <div>
          <h4 class="mb-1">&#127963; إدارة مجمعات الجامعة</h4>
          <span class="text-muted small">إدارة الفروع والمجمعات التي تعمل فيها الجامعة (الخرطوم، بورتسودان، القاهرة، الرياض...)</span>
        </div>
        ${canWrite ? '<button class="btn btn-primary btn-sm" onclick="CampusesModule.openForm()">&#10133; إضافة مجمع</button>' : ''}
      </div>
      <div class="card">
        <div class="card-body">
          <div class="table-responsive">
            <table class="table table-sm table-bordered align-middle mb-0">
              <thead>
                <tr>
                  <th style="width:60px">#</th>
                  <th>الاسم بالعربية</th>
                  <th>الاسم بالإنجليزية</th>
                  <th>الرمز</th>
                  <th>الجامعة</th>
                  <th class="center">الحالة</th>
                  <th class="center" style="width:130px">إجراءات</th>
                </tr>
              </thead>
              <tbody id="campuses-table-body"></tbody>
            </table>
          </div>
        </div>
      </div>`;
    this.renderTable();
  },

  async renderTable() {
    const tbody = document.getElementById('campuses-table-body');
    if (!tbody) return;
    const rows = await API.get('/campuses');
    this.state.list = rows || [];
    tbody.innerHTML = rows.length ? rows.map(c => `
      <tr>
        <td>${c.id}</td>
        <td>${c.name_ar}</td>
        <td>${c.name_en}</td>
        <td><span class="badge bg-secondary">${c.code}</span></td>
        <td>${c.uni_name_ar || '—'}</td>
        <td class="center">${c.is_active ? '<span class="badge bg-success">نشط</span>' : '<span class="badge bg-secondary">معطّل</span>'}</td>
        <td class="center text-nowrap">
          ${Auth.canWrite() ? `<button class="btn btn-sm btn-warning" onclick="CampusesModule.openForm(${c.id})">&#9998;&#65039;</button>
          <button class="btn btn-sm btn-danger" onclick="CampusesModule.remove(${c.id})">&#128465;&#65039;</button>` : '—'}
        </td>
      </tr>`).join('') : '<tr><td colspan="7" class="text-center text-muted py-4">لا توجد مجمعات</td></tr>';
  },

  async openForm(id) {
    const isEdit = !!id;
    const c = isEdit ? this.state.list.find(x => x.id == id) : null;
    const body = `
      <div class="row g-3">
        <div class="col-md-6">
          <label class="form-label">الاسم بالعربية <span class="text-danger">*</span></label>
          <input type="text" class="form-control" id="cp-name-ar" value="${c ? c.name_ar : ''}" placeholder="مجمع الخرطوم">
        </div>
        <div class="col-md-6">
          <label class="form-label">الاسم بالإنجليزية <span class="text-danger">*</span></label>
          <input type="text" class="form-control" id="cp-name-en" value="${c ? c.name_en : ''}" placeholder="Khartoum Campus">
        </div>
        <div class="col-md-4">
          <label class="form-label">الرمز <span class="text-danger">*</span></label>
          <input type="text" class="form-control" id="cp-code" value="${c ? c.code : ''}" placeholder="KRT">
        </div>
        <div class="col-md-4">
          <label class="form-label">الحالة</label>
          <select class="form-select" id="cp-active">
            <option value="1"${!c || c.is_active ? ' selected' : ''}>نشط</option>
            <option value="0"${c && !c.is_active ? ' selected' : ''}>معطّل</option>
          </select>
        </div>
      </div>`;

    const modalId = 'cp-modal';
    const oldEl = document.getElementById(modalId);
    if (oldEl) { window.cpModal && window.cpModal.hide(); oldEl.remove(); }
    const holder = document.createElement('div');
    holder.innerHTML = `
      <div class="modal fade" id="${modalId}" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">${isEdit ? '&#9998;&#65039; تعديل مجمع' : '&#10133; إضافة مجمع جديد'}</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="إغلاق"></button>
            </div>
            <div class="modal-body">${body}</div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إلغاء</button>
              <button type="button" class="btn btn-primary" onclick="CampusesModule.save(${isEdit ? id : 'null'})">حفظ</button>
            </div>
          </div>
        </div>
      </div>`;
    const el = holder.firstElementChild;
    document.body.appendChild(el);
    window.cpModal = new bootstrap.Modal(el);
    el.addEventListener('hidden.bs.modal', () => { window.cpModal.dispose(); el.remove(); });
    window.cpModal.show();
  },

  closeModal() {
    if (window.cpModal) window.cpModal.hide();
  },

  async save(id) {
    const data = {
      name_ar: document.getElementById('cp-name-ar').value.trim(),
      name_en: document.getElementById('cp-name-en').value.trim(),
      code: document.getElementById('cp-code').value.trim().toUpperCase(),
      university_id: 1,
      is_active: document.getElementById('cp-active').value === '1'
    };
    if (!data.name_ar || !data.name_en || !data.code) { alert('يرجى ملء جميع الحقول الإلزامية'); return; }
    try {
      if (id) await API.put(`/campuses/${id}`, data);
      else await API.post('/campuses', data);
      this.closeModal();
      await this.render();
    } catch (e) { alert(e.message); }
  },

  async remove(id) {
    const c = this.state.list.find(x => x.id == id);
    if (!confirm(`هل أنت متأكد من حذف مجمع "${c ? c.name_ar : id}"؟ سيتم فك ارتباط بياناته ولا يمكن التراجع`)) return;
    try {
      await API.del(`/campuses/${id}`);
      await this.render();
    } catch (e) { alert(e.message); }
  }
};