const SettingsModule = {
  render() {
    const u = Auth.user || {};
    const initial = (u.full_name || '?').trim().charAt(0);
    const roleLabel = Auth.roleLabel(u.role);
    const deptInfo = u.department_code ? `<span class="um-dept-chip">${SettingsModule.esc(u.department_code)}</span>` : '';
    const campusInfo = u.campus_name ? `<span class="um-dept-chip">&#127963; ${SettingsModule.esc(u.campus_name)}</span>` : '';
    const collegeInfo = u.college_name ? `<span class="um-dept-chip">&#127979; ${SettingsModule.esc(u.college_name)}</span>` : '';

    document.getElementById('app-content').innerHTML = `
      <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
        <div>
          <h4 class="mb-1">&#9881;&#65039; الإعدادات</h4>
          <span class="text-muted small">إدارة حسابك الشخصي وتغيير كلمة المرور</span>
        </div>
      </div>

      <div class="row g-3">
        <!-- Profile card -->
        <div class="col-lg-6">
          <div class="card st-card">
            <div class="card-header bg-white border-bottom-0 pb-0">
              <strong>&#128100; الملف الشخصي</strong>
            </div>
            <div class="card-body pt-2">
              <div class="st-profile-head">
                <div class="user-avatar um-avatar-${SettingsModule.esc(u.role)}">${SettingsModule.esc(initial)}</div>
                <div class="user-info">
                  <strong>${SettingsModule.esc(u.full_name)}</strong>
                  <small>@${SettingsModule.esc(u.username)}</small>
                </div>
                <span class="badge bg-${u.role === 'admin' ? 'danger' : u.role === 'coordinator' ? 'warning' : u.role === 'dean' ? 'info' : u.role === 'supervisor' ? 'success' : 'secondary'}">${roleLabel}</span>
              </div>
              <div id="st-profile-alert"></div>
              <div class="mb-3">
                <label class="form-label">الاسم الكامل <span class="text-danger">*</span></label>
                <input type="text" class="form-control" id="st-fullname" maxlength="255" value="${SettingsModule.esc(u.full_name || '')}" placeholder="أدخل اسمك الكامل">
                <div class="form-text">سيظهر هذا الاسم في الشريط العلوي وفي التقارير المتعلقة بك</div>
              </div>
              <button type="button" class="btn btn-primary st-btn" onclick="SettingsModule.saveProfile()">&#128190; حفظ الاسم</button>
            </div>
          </div>
        </div>

        <!-- Password card -->
        <div class="col-lg-6">
          <div class="card st-card">
            <div class="card-header bg-white border-bottom-0 pb-0">
              <strong>&#128274; تغيير كلمة المرور</strong>
            </div>
            <div class="card-body pt-2">
              <div id="st-password-alert"></div>
              <div class="mb-3">
                <label class="form-label">كلمة المرور الحالية <span class="text-danger">*</span></label>
                <input type="password" class="form-control" id="st-current-pass" autocomplete="current-password" placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;">
              </div>
              <div class="mb-3">
                <label class="form-label">كلمة المرور الجديدة <span class="text-danger">*</span></label>
                <input type="password" class="form-control" id="st-new-pass" autocomplete="new-password" oninput="SettingsModule.strength(this.value)" placeholder="6 أحرف على الأقل">
                <div class="progress st-strength-bar d-none" id="st-strength-wrap" style="height:5px">
                  <div class="progress-bar" id="st-strength-bar" style="width:0%"></div>
                </div>
                <div class="form-text" id="st-strength-text">استخدم مزيجاً من الحروف والأرقام لزيادة القوة</div>
              </div>
              <div class="mb-3">
                <label class="form-label">تأكيد كلمة المرور الجديدة <span class="text-danger">*</span></label>
                <input type="password" class="form-control" id="st-confirm-pass" autocomplete="new-password" placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;">
              </div>
              <button type="button" class="btn btn-primary st-btn" onclick="SettingsModule.changePassword()">&#128272; تغيير كلمة المرور</button>
            </div>
          </div>
        </div>

        <!-- Account info -->
        <div class="col-lg-6">
          <div class="card st-card">
            <div class="card-header bg-white border-bottom-0 pb-0">
              <strong>&#8505;&#65039; معلومات الحساب</strong>
            </div>
            <div class="card-body pt-2">
              <table class="table table-sm table-borderless mb-0 st-info-table">
                <tbody>
                  <tr><td class="st-info-label">اسم المستخدم</td><td dir="ltr" class="text-start">${SettingsModule.esc(u.username)}</td></tr>
                  <tr><td class="st-info-label">الدور</td><td>${roleLabel}</td></tr>
                  <tr><td class="st-info-label">القسم</td><td>${deptInfo || '<span class="text-muted">&mdash;</span>'}</td></tr>
                  <tr><td class="st-info-label">المجمع</td><td>${campusInfo || '<span class="text-muted">&mdash;</span>'}</td></tr>
                  <tr><td class="st-info-label">الكلية</td><td>${collegeInfo || '<span class="text-muted">&mdash;</span>'}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>`;
  },

  esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  },

  alert(id, type, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = `<div class="alert alert-${type} py-2 px-3 small mt-2 mb-0">${msg}</div>`;
    setTimeout(() => { if (el.firstChild) el.innerHTML = ''; }, 5000);
  },

  strength(v) {
    const wrap = document.getElementById('st-strength-wrap');
    const bar = document.getElementById('st-strength-bar');
    const text = document.getElementById('st-strength-text');
    if (!wrap || !bar || !text) return;
    wrap.classList.toggle('d-none', !v);
    let score = 0;
    if (v.length >= 6) score++;
    if (v.length >= 10) score++;
    if (/[A-Za-z]/.test(v) && /\d/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    const levels = [
      ['20%', '#e74c3c', 'ضعيفة جداً'],
      ['40%', '#e67e22', 'ضعيفة'],
      ['65%', '#f1c40f', 'متوسطة'],
      ['85%', '#27ae60', 'قوية'],
      ['100%', '#1e8449', 'قوية جداً']
    ];
    const [w, color, label] = levels[score];
    bar.style.width = w;
    bar.style.background = color;
    text.textContent = v ? `قوة كلمة المرور: ${label}` : 'استخدم مزيجاً من الحروف والأرقام لزيادة القوة';
  },

  async saveProfile() {
    const fullName = document.getElementById('st-fullname').value.trim();
    if (!fullName) {
      SettingsModule.alert('st-profile-alert', 'warning', '&#9888;&#65039; يرجى إدخال الاسم الكامل');
      return;
    }
    try {
      const updated = await API.put('/auth/profile', { full_name: fullName });
      Auth.user.full_name = updated.full_name;
      localStorage.setItem('brs_user', JSON.stringify(Auth.user));
      App.buildNav();
      SettingsModule.alert('st-profile-alert', 'success', '&#9989; تم تحديث اسمك بنجاح');
    } catch (e) {
      SettingsModule.alert('st-profile-alert', 'danger', `&#10060; ${e.message}`);
    }
  },

  async changePassword() {
    const currentPassword = document.getElementById('st-current-pass').value;
    const newPassword = document.getElementById('st-new-pass').value;
    const confirmPassword = document.getElementById('st-confirm-pass').value;

    if (!currentPassword || !newPassword || !confirmPassword) {
      SettingsModule.alert('st-password-alert', 'warning', '&#9888;&#65039; يرجى ملء جميع حقول كلمة المرور');
      return;
    }
    if (newPassword.length < 6) {
      SettingsModule.alert('st-password-alert', 'warning', '&#9888;&#65039; كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل');
      return;
    }
    if (newPassword !== confirmPassword) {
      SettingsModule.alert('st-password-alert', 'danger', '&#10060; كلمتا المرور الجديدتان غير متطابقتين');
      return;
    }
    try {
      await API.put('/auth/profile/password', { current_password: currentPassword, new_password: newPassword });
      SettingsModule.alert('st-password-alert', 'success', '&#9989; تم تغيير كلمة المرور بنجاح');
      document.getElementById('st-current-pass').value = '';
      document.getElementById('st-new-pass').value = '';
      document.getElementById('st-confirm-pass').value = '';
      SettingsModule.strength('');
    } catch (e) {
      SettingsModule.alert('st-password-alert', 'danger', `&#10060; ${e.message}`);
    }
  }
};
