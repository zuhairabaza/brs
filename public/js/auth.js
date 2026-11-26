const Auth = {
  user: null,

  init() {
    const token = localStorage.getItem('brs_token');
    const userData = localStorage.getItem('brs_user');
    if (token && userData) {
      try {
        this.user = JSON.parse(userData);
        return true;
      } catch (e) {
        this.clear();
        return false;
      }
    }
    return false;
  },

  isLoggedIn() {
    return !!this.user && !!localStorage.getItem('brs_token');
  },

  async login(e) {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    const errorEl = document.getElementById('login-error');
    const btn = document.getElementById('login-btn');

    errorEl.classList.add('d-none');
    btn.disabled = true;
    btn.textContent = 'جاري تسجيل الدخول...';

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'خطأ في تسجيل الدخول');
      }
      localStorage.setItem('brs_token', data.token);
      localStorage.setItem('brs_user', JSON.stringify(data.user));
      this.user = data.user;
      App.showApp();
    } catch (err) {
      errorEl.textContent = err.message;
      errorEl.classList.remove('d-none');
    } finally {
      document.getElementById('login-password').value = '';
      btn.disabled = false;
      btn.textContent = 'تسجيل الدخول';
    }
  },

  logout() {
    this.clear();
    if (window.location.hash || window.location.pathname !== '/') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    App.showLogin();
  },

  clear() {
    this.user = null;
    localStorage.removeItem('brs_token');
    localStorage.removeItem('brs_user');
  },

  getRole() {
    return this.user ? this.user.role : null;
  },

  isAdmin() {
    return this.getRole() === 'admin';
  },

  isCoordinator() {
    return this.getRole() === 'coordinator';
  },

  isDean() {
    return this.getRole() === 'dean';
  },

  isSupervisor() {
    return this.getRole() === 'supervisor';
  },

  isViewer() {
    return this.getRole() === 'viewer';
  },

  canWrite() {
    return this.isAdmin() || this.isCoordinator() || this.isDean() || this.isSupervisor();
  },

  canDelete() {
    return this.isAdmin();
  },

  getDeptCode() {
    return this.user ? this.user.department_code : null;
  },

  getCampusId() {
    return this.user ? this.user.campus_id : null;
  },

  getCollegeId() {
    return this.user ? this.user.college_id : null;
  },

  isScoped() {
    return (this.isCoordinator() || this.isSupervisor()) && this.getCampusId();
  },

  currentCampusId() {
    if (this.isScoped()) return this.getCampusId();
    const sel = sessionStorage.getItem('brs_campus_id');
    return sel ? Number(sel) : null;
  },

  setCampusId(id) {
    if (!id) sessionStorage.removeItem('brs_campus_id');
    else sessionStorage.setItem('brs_campus_id', String(id));
  },

  roleLabel(role) {
    const labels = { admin: 'مسؤول النظام', coordinator: 'منسّق قسم', dean: 'عميد الكلية', supervisor: 'مشرف', viewer: 'مشاهد' };
    return labels[role] || role;
  }
};
