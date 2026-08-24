const AcademicCalendarModule = {
  selectedYearId: null,

  async render() {
    const years = await API.get('/academic-calendar/years');
    const canWrite = Auth.isAdmin();
    const canDelete = Auth.canDelete();

    if (years.length > 0) {
      const activeYear = years.find(y => y.is_active);
      const stored = years.find(y => String(y.id) === String(AcademicCalendarModule.selectedYearId));
      AcademicCalendarModule.selectedYearId = (stored || activeYear || years[0]).id;
    } else {
      AcademicCalendarModule.selectedYearId = null;
    }

    let html = `
      <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h4>&#128197; إدارة التقويم الدراسي</h4>
        <div class="d-flex align-items-center gap-2">
          <label class="fw-bold">العام الدراسي:</label>
          <select class="form-select" style="width:auto" onchange="AcademicCalendarModule.changeYear(this.value)">
            ${years.length === 0 ? '<option value="">لا توجد أعوام مسجلة</option>' : ''}
            ${years.map(y => `<option value="${y.id}" ${String(y.id) === String(AcademicCalendarModule.selectedYearId) ? 'selected' : ''}>${y.name_ar}${y.is_active ? ' ★' : ''}</option>`).join('')}
          </select>
          ${canDelete ? '<button class="btn btn-primary" onclick="AcademicCalendarModule.showYearModal()">إضافة عام دراسي</button>' : ''}
        </div>
      </div>`;

    if (!AcademicCalendarModule.selectedYearId) {
      html += `
        <div class="text-center py-5 text-muted">
          <h5>لا توجد أعوام دراسية مسجلة</h5>
          ${canWrite ? '<button class="btn btn-primary mt-2" onclick="AcademicCalendarModule.showYearModal()">إضافة العام الدراسي الأول</button>' : ''}
        </div>`;
      document.getElementById('app-content').innerHTML = html;
      return;
    }

    const yearId = AcademicCalendarModule.selectedYearId;
    const year = years.find(y => String(y.id) === String(yearId));
    const [terms, holidays] = await Promise.all([
      API.get(`/academic-calendar/terms?year_id=${yearId}`),
      API.get(`/academic-calendar/holidays?year_id=${yearId}`)
    ]);

    // Year info card
    html += `
      <div class="card mb-3">
        <div class="card-header bg-dark text-white d-flex justify-content-between align-items-center">
          <span>&#127979; بيانات العام الدراسي: ${year.name_ar} ${year.is_active ? '<span class="badge bg-success">العام الحالي</span>' : ''}</span>
          <div>
            ${canWrite ? `<button class="btn btn-sm ${year.is_active ? 'btn-outline-light' : 'btn-warning'}" onclick="AcademicCalendarModule.toggleYear(${year.id}, ${!year.is_active})">${year.is_active ? 'إلغاء التنشيط' : 'تنشيط كعام حالي'}</button>` : ''}
            ${canWrite ? `<button class="btn btn-sm btn-light" onclick='AcademicCalendarModule.showYearModal(${JSON.stringify(year)})'>تعديل</button>` : ''}
            ${canDelete ? `<button class="btn btn-sm btn-danger" onclick="AcademicCalendarModule.deleteYear(${year.id})">حذف</button>` : ''}
          </div>
        </div>
        <div class="card-body d-flex flex-wrap gap-4">
          <div><small class="text-muted d-block">بداية العام</small><strong>${AcademicCalendarModule.fmt(year.start_date)}</strong></div>
          <div><small class="text-muted d-block">نهاية العام</small><strong>${AcademicCalendarModule.fmt(year.end_date)}</strong></div>
          <div><small class="text-muted d-block">عدد الفصول</small><strong>${terms.length}</strong></div>
          <div><small class="text-muted d-block">عدد العطلات الرسمية</small><strong>${holidays.length}</strong></div>
          ${year.notes ? `<div class="flex-fill"><small class="text-muted d-block">ملاحظات</small><span>${year.notes}</span></div>` : ''}
        </div>
      </div>`;

    // Terms card
    html += `
      <div class="card mb-3">
        <div class="card-header bg-primary text-white d-flex justify-content-between align-items-center">
          <span>&#128203; الفصول الدراسية</span>
          ${canWrite ? `<button class="btn btn-sm btn-light" onclick="AcademicCalendarModule.showTermModal()">إضافة فصل دراسي</button>` : ''}
        </div>
        <div class="card-body p-0">`;
    if (terms.length === 0) {
      html += '<p class="text-muted text-center py-4 m-0">لا توجد فصول دراسية مسجلة لهذا العام</p>';
    } else {
      html += `<div class="table-responsive"><table class="table table-sm table-bordered table-hover mb-0 ac-table">
                <thead><tr>
                  <th>الفصل</th><th>البداية</th><th>النهاية</th><th>بداية الامتحانات</th><th>نهاية الامتحانات</th>
                  <th>الملاحق والبدائل</th><th>النتائج</th><th>بدء التسجيل</th><th>نهاية التسجيل</th><th>الحالة</th>${canWrite ? '<th>إجراءات</th>' : ''}
                </tr></thead>
                <tbody>`;
    for (const t of terms) {
      const makeup = (t.makeup_exams_start_date || t.makeup_exams_end_date)
        ? `${AcademicCalendarModule.fmt(t.makeup_exams_start_date)} - ${AcademicCalendarModule.fmt(t.makeup_exams_end_date)}` : '-';
      html += `<tr${t.is_active ? ' class="table-success"' : ''}>
          <td><strong>${t.name_ar}</strong></td>
          <td>${AcademicCalendarModule.fmt(t.start_date)}</td>
          <td>${AcademicCalendarModule.fmt(t.end_date)}</td>
          <td>${AcademicCalendarModule.fmt(t.exams_start_date)}</td>
          <td>${AcademicCalendarModule.fmt(t.exams_end_date)}</td>
          <td>${makeup}</td>
          <td>${AcademicCalendarModule.fmt(t.results_date)}</td>
          <td>${AcademicCalendarModule.fmt(t.registration_start)}</td>
          <td>${AcademicCalendarModule.fmt(t.registration_end)}</td>
          <td>${t.is_active ? '<span class="badge bg-success">الحالي</span>' : '-'}</td>
          ${canWrite ? `<td class="text-nowrap">
            <button class="btn btn-sm btn-warning btn-action" onclick='AcademicCalendarModule.showTermModal(${JSON.stringify(t)})'>تعديل</button>
            ${canDelete ? `<button class="btn btn-sm btn-danger btn-action" onclick="AcademicCalendarModule.deleteTerm(${t.id})">حذف</button>` : ''}
          </td>` : ''}
        </tr>`;
    }
    html += `</tbody></table></div>`;
    }
    html += `</div></div>`;

    // Holidays card
    html += `
      <div class="card mb-3">
        <div class="card-header" style="background:#7d6608;color:#fff;display:flex;justify-content:space-between;align-items:center">
          <span>&#127873; العطلات الرسمية</span>
          ${canWrite ? `<button class="btn btn-sm btn-light" onclick="AcademicCalendarModule.showHolidayModal()">إضافة عطلة</button>` : ''}
        </div>
        <div class="card-body p-0">`;
    if (holidays.length === 0) {
      html += '<p class="text-muted text-center py-4 m-0">لا توجد عطلات رسمية مسجلة لهذا العام</p>';
    } else {
      html += `<div class="table-responsive"><table class="table table-sm table-bordered table-hover mb-0">
                <thead><tr><th>اسم العطلة</th><th>من تاريخ</th><th>إلى تاريخ</th><th>عدد الأيام</th><th>ملاحظات</th>${canWrite ? '<th>إجراءات</th>' : ''}</tr></thead>
                <tbody>`;
    for (const h of holidays) {
      const days = Math.round((new Date(h.end_date) - new Date(h.start_date)) / 86400000) + 1;
      html += `<tr>
          <td><strong>${h.name_ar}</strong></td>
          <td>${AcademicCalendarModule.fmt(h.start_date)}</td>
          <td>${AcademicCalendarModule.fmt(h.end_date)}</td>
          <td>${days}</td>
          <td>${h.notes || '-'}</td>
          ${canWrite ? `<td class="text-nowrap">
            <button class="btn btn-sm btn-warning btn-action" onclick='AcademicCalendarModule.showHolidayModal(${JSON.stringify(h)})'>تعديل</button>
            ${canDelete ? `<button class="btn btn-sm btn-danger btn-action" onclick="AcademicCalendarModule.deleteHoliday(${h.id})">حذف</button>` : ''}
          </td>` : ''}
        </tr>`;
    }
    html += `</tbody></table></div>`;
    }
    html += `</div></div>`;

    document.getElementById('app-content').innerHTML = html;
  },

  dval(v) { return v ? String(v).slice(0, 10) : ''; },

  fmt(v) {
    const d = AcademicCalendarModule.dval(v);
    if (!d) return '-';
    const [y, m, day] = d.split('-');
    return `${day}/${m}/${y}`;
  },

  changeYear(id) {
    AcademicCalendarModule.selectedYearId = id;
    AcademicCalendarModule.render();
  },

  closeModal() {
    const m = document.getElementById('ac-modal');
    if (m) m.remove();
  },

  modalShell(title, bodyHtml, saveFn) {
    document.getElementById('app-content').insertAdjacentHTML('beforeend', `
      <div class="modal show d-block" id="ac-modal" tabindex="-1" style="background:rgba(0,0,0,0.5)">
        <div class="modal-dialog modal-lg modal-dialog-scrollable"><div class="modal-content" style="direction:rtl;text-align:right">
          <div class="modal-header"><h5 class="modal-title">${title}</h5></div>
          <div class="modal-body">${bodyHtml}</div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="AcademicCalendarModule.closeModal()">إلغاء</button>
            <button class="btn btn-primary" onclick="${saveFn}">حفظ</button>
          </div>
        </div></div>
      </div>`);
  },

  dateField(id, label, value) {
    return `
      <div class="col-md-4 col-6 mb-2">
        <label class="form-label">${label}:</label>
        <input type="date" class="form-control form-control-sm" id="${id}" value="${AcademicCalendarModule.dval(value)}">
      </div>`;
  },

  // ===== Year =====
  showYearModal(year) {
    AcademicCalendarModule.modalShell(year ? 'تعديل العام الدراسي' : 'إضافة عام دراسي جديد', `
        <div class="row">
          <div class="col-md-6 mb-2">
            <label class="form-label">اسم العام الدراسي:</label>
            <input type="text" class="form-control" id="ay-name" placeholder="مثال: 2025/2026" value="${year ? year.name_ar : ''}">
          </div>
          <div class="col-md-3 col-6 mb-2">
            <label class="form-label">بداية العام:</label>
            <input type="date" class="form-control" id="ay-start" value="${year ? year.start_date : ''}">
          </div>
          <div class="col-md-3 col-6 mb-2">
            <label class="form-label">نهاية العام:</label>
            <input type="date" class="form-control" id="ay-end" value="${year ? year.end_date : ''}">
          </div>
          <div class="col-md-12 mb-2">
            <label class="form-label">ملاحظات:</label>
            <textarea class="form-control" id="ay-notes" rows="2">${year && year.notes ? year.notes : ''}</textarea>
          </div>
          <div class="col-md-12">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="ay-active" ${!year || year.is_active ? 'checked' : ''}>
              <label class="form-check-label" for="ay-active">تنشيط كعام دراسي حالي</label>
            </div>
          </div>
        </div>`, `AcademicCalendarModule.saveYear(${year ? year.id : 'null'})`);
  },

  async saveYear(id) {
    const data = {
      name_ar: document.getElementById('ay-name').value.trim(),
      start_date: document.getElementById('ay-start').value,
      end_date: document.getElementById('ay-end').value,
      notes: document.getElementById('ay-notes').value.trim() || null,
      is_active: document.getElementById('ay-active').checked
    };
    if (!data.name_ar || !data.start_date || !data.end_date) { alert('يرجى ملء جميع الحقول المطلوبة'); return; }
    if (data.end_date <= data.start_date) { alert('يجب أن يكون تاريخ نهاية العام بعد تاريخ البداية'); return; }
    try {
      if (id) await API.put(`/academic-calendar/years/${id}`, data);
      else await API.post('/academic-calendar/years', data);
      AcademicCalendarModule.closeModal();
      AcademicCalendarModule.render();
    } catch (e) { alert(e.message); }
  },

  async toggleYear(id, isActive) {
    try {
      await API.put(`/academic-calendar/years/${id}`, { is_active: isActive });
      AcademicCalendarModule.render();
    } catch (e) { alert(e.message); }
  },

  deleteYear(id) {
    if (confirm('سيتم حذف العام الدراسي مع جميع فصوله وعطلاته. هل أنت متأكد؟')) {
      API.del(`/academic-calendar/years/${id}`).then(() => {
        if (String(AcademicCalendarModule.selectedYearId) === String(id)) AcademicCalendarModule.selectedYearId = null;
        AcademicCalendarModule.render();
      }).catch(e => alert(e.message));
    }
  },

  // ===== Term =====
  showTermModal(term) {
    AcademicCalendarModule.modalShell(term ? 'تعديل الفصل الدراسي' : 'إضافة فصل دراسي جديد', `
        <input type="hidden" id="at-id" value="${term ? term.id : ''}">
        <div class="row">
          <div class="col-md-5 col-7 mb-2">
            <label class="form-label">اسم الفصل:</label>
            <input type="text" class="form-control" id="at-name" placeholder="مثال: الفصل الدراسي الأول" value="${term ? term.name_ar : ''}">
          </div>
          <div class="col-md-2 col-5 mb-2">
            <label class="form-label">الترتيب:</label>
            <input type="number" min="1" class="form-control" id="at-order" value="${term ? term.term_order : 1}">
          </div>
          <div class="col-md-5 mb-2 pt-4">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="at-active" ${term && term.is_active ? 'checked' : ''}>
              <label class="form-check-label" for="at-active">تنشيط كفصل حالي</label>
            </div>
          </div>
        </div>
        <div class="section-title mt-2">&#128337; فترة الدراسة</div>
        <div class="row">
          ${AcademicCalendarModule.dateField('at-start', 'بداية الفصل', term && term.start_date)}
          ${AcademicCalendarModule.dateField('at-end', 'نهاية الفصل', term && term.end_date)}
        </div>
        <div class="section-title mt-2">&#128221; امتحانات نهاية الفصل</div>
        <div class="row">
          ${AcademicCalendarModule.dateField('at-exams-start', 'بداية الامتحانات', term && term.exams_start_date)}
          ${AcademicCalendarModule.dateField('at-exams-end', 'نهاية الامتحانات', term && term.exams_end_date)}
        </div>
        <div class="section-title mt-2">&#128260; امتحانات الملاحق والبدائل</div>
        <div class="row">
          ${AcademicCalendarModule.dateField('at-makeup-start', 'بداية الملاحق والبدائل', term && term.makeup_exams_start_date)}
          ${AcademicCalendarModule.dateField('at-makeup-end', 'نهاية الملاحق والبدائل', term && term.makeup_exams_end_date)}
          ${AcademicCalendarModule.dateField('at-results', 'تاريخ إعلان النتائج', term && term.results_date)}
        </div>
        <div class="section-title mt-2">&#128221; فترة التسجيل</div>
        <div class="row">
          ${AcademicCalendarModule.dateField('at-reg-start', 'بداية التسجيل', term && term.registration_start)}
          ${AcademicCalendarModule.dateField('at-reg-end', 'نهاية التسجيل', term && term.registration_end)}
        </div>`,
      `AcademicCalendarModule.saveTerm(${term ? term.id : 'null'})`);
  },

  val(id) { return document.getElementById(id).value || null; },

  async saveTerm(id) {
    const data = {
      academic_year_id: Number(AcademicCalendarModule.selectedYearId),
      name_ar: document.getElementById('at-name').value.trim(),
      term_order: Number(document.getElementById('at-order').value) || 1,
      start_date: AcademicCalendarModule.val('at-start'),
      end_date: AcademicCalendarModule.val('at-end'),
      exams_start_date: AcademicCalendarModule.val('at-exams-start'),
      exams_end_date: AcademicCalendarModule.val('at-exams-end'),
      makeup_exams_start_date: AcademicCalendarModule.val('at-makeup-start'),
      makeup_exams_end_date: AcademicCalendarModule.val('at-makeup-end'),
      results_date: AcademicCalendarModule.val('at-results'),
      registration_start: AcademicCalendarModule.val('at-reg-start'),
      registration_end: AcademicCalendarModule.val('at-reg-end'),
      is_active: document.getElementById('at-active').checked
    };
    if (!data.name_ar || !data.start_date || !data.end_date) { alert('يرجى إدخال اسم الفصل وتاريخي البداية والنهاية على الأقل'); return; }
    if (data.end_date <= data.start_date) { alert('يجب أن يكون تاريخ نهاية الفصل بعد تاريخ البداية'); return; }
    if ((data.exams_start_date && data.exams_end_date) && data.exams_end_date < data.exams_start_date) { alert('نهاية الامتحانات يجب أن تكون بعد بدايتها'); return; }
    if ((data.makeup_exams_start_date && data.makeup_exams_end_date) && data.makeup_exams_end_date < data.makeup_exams_start_date) { alert('نهاية الملاحق والبدائل يجب أن تكون بعد بدايتها'); return; }
    if ((data.registration_start && data.registration_end) && data.registration_end < data.registration_start) { alert('نهاية التسجيل يجب أن تكون بعد بدايته'); return; }
    try {
      if (id) await API.put(`/academic-calendar/terms/${id}`, data);
      else await API.post('/academic-calendar/terms', data);
      AcademicCalendarModule.closeModal();
      AcademicCalendarModule.render();
    } catch (e) { alert(e.message); }
  },

  deleteTerm(id) {
    if (confirm('هل أنت متأكد من حذف هذا الفصل الدراسي؟')) {
      API.del(`/academic-calendar/terms/${id}`).then(() => AcademicCalendarModule.render()).catch(e => alert(e.message));
    }
  },

  // ===== Holiday =====
  showHolidayModal(holiday) {
    AcademicCalendarModule.modalShell(holiday ? 'تعديل عطلة رسمية' : 'إضافة عطلة رسمية', `
        <div class="row">
          <div class="col-md-6 mb-2">
            <label class="form-label">اسم العطلة:</label>
            <input type="text" class="form-control" id="ah-name" placeholder="مثال: عيد الفطر" value="${holiday ? holiday.name_ar : ''}">
          </div>
          ${AcademicCalendarModule.dateField('ah-start', 'من تاريخ', holiday && holiday.start_date).replace('col-md-4 col-6', 'col-md-3 col-6')}
          ${AcademicCalendarModule.dateField('ah-end', 'إلى تاريخ', holiday && holiday.end_date).replace('col-md-4 col-6', 'col-md-3 col-6')}
          <div class="col-md-12 mb-2">
            <label class="form-label">ملاحظات:</label>
            <input type="text" class="form-control" id="ah-notes" value="${holiday && holiday.notes ? holiday.notes : ''}">
          </div>
        </div>`,
      `AcademicCalendarModule.saveHoliday(${holiday ? holiday.id : 'null'})`);
  },

  async saveHoliday(id) {
    const data = {
      academic_year_id: Number(AcademicCalendarModule.selectedYearId),
      name_ar: document.getElementById('ah-name').value.trim(),
      start_date: AcademicCalendarModule.val('ah-start'),
      end_date: AcademicCalendarModule.val('ah-end'),
      notes: AcademicCalendarModule.val('ah-notes')
    };
    if (!data.name_ar || !data.start_date || !data.end_date) { alert('يرجى ملء جميع الحقول المطلوبة'); return; }
    if (data.end_date < data.start_date) { alert('يجب أن يكون تاريخ النهاية بعد أو مساوياً لتاريخ البداية'); return; }
    try {
      if (id) await API.put(`/academic-calendar/holidays/${id}`, data);
      else await API.post('/academic-calendar/holidays', data);
      AcademicCalendarModule.closeModal();
      AcademicCalendarModule.render();
    } catch (e) { alert(e.message); }
  },

  deleteHoliday(id) {
    if (confirm('هل أنت متأكد من حذف هذه العطلة؟')) {
      API.del(`/academic-calendar/holidays/${id}`).then(() => AcademicCalendarModule.render()).catch(e => alert(e.message));
    }
  }
};
