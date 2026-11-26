const App = {
  currentRoute: '',
  routes: {
    'dashboard':    { handler: () => App.showDashboard(),      roles: ['admin', 'coordinator', 'dean', 'supervisor', 'viewer'] },
    'colleges':     { handler: () => CollegesModule.render(),  roles: ['admin'] },
    'campuses':     { handler: () => CampusesModule.render(),  roles: ['admin'] },
    'courses':      { handler: () => CoursesModule.render(),   roles: ['admin', 'coordinator', 'dean', 'supervisor', 'viewer'] },
    'plans':        { handler: () => CurriculumPlansModule.render(), roles: ['admin', 'coordinator', 'dean', 'supervisor', 'viewer'] },
    'cohorts':      { handler: () => CohortsModule.render(),   roles: ['admin', 'coordinator', 'dean', 'supervisor', 'viewer'] },
    'instructors':  { handler: () => InstructorsModule.render(), roles: ['admin', 'coordinator', 'dean', 'supervisor', 'viewer'] },
    'assignments':  { handler: () => AssignmentsModule.render(), roles: ['admin', 'coordinator', 'dean', 'supervisor', 'viewer'] },
    'weekly':       { handler: () => WeeklyEntriesModule.render(), roles: ['admin', 'coordinator', 'dean', 'supervisor', 'viewer'] },
    'attendance':   { handler: () => AttendanceModule.render(), roles: ['admin', 'coordinator', 'dean', 'supervisor'] },
    'taAttendance': { handler: () => TaAttendanceModule.render(), roles: ['admin', 'coordinator', 'dean', 'supervisor'] },
    'schedules':    { handler: () => LectureSchedulesModule.render(), roles: ['admin', 'coordinator', 'dean', 'supervisor'] },
    'calendar':     { handler: () => AcademicCalendarModule.render(), roles: ['admin', 'coordinator', 'dean', 'supervisor', 'viewer'] },
    'reports':      { handler: () => ReportsModule.render(), roles: ['admin', 'coordinator', 'dean', 'supervisor', 'viewer'] },
    'users':        { handler: () => App.showUsers(),          roles: ['admin'] },
    'settings':     { handler: () => SettingsModule.render(),  roles: ['admin', 'coordinator', 'dean', 'supervisor', 'viewer'] }
  },

  init() {
    window.addEventListener('hashchange', () => {
      if (!Auth.isLoggedIn()) {
        window.location.replace(window.location.pathname + window.location.search);
        return;
      }
      App.navigate();
    });
    if (Auth.init()) {
      App.showApp();
    } else {
      App.showLogin();
    }
  },

  showLogin() {
    document.getElementById('login-page').classList.remove('d-none');
    document.getElementById('main-app').classList.add('d-none');
    document.getElementById('login-username').focus();
  },

  showApp() {
    document.getElementById('login-page').classList.add('d-none');
    document.getElementById('main-app').classList.remove('d-none');
    App.buildNav();
    CampusesModule.renderFilterBar();
    App.navigate();
  },

  buildNav() {
    const role = Auth.getRole();

    // Top navbar items
    const topNavItems = [
      { id: 'dashboard', icon: '&#127968;', label: 'الرئيسية', hint: 'الصفحة الرئيسية وملخص النظام' },
      { id: 'calendar', icon: '&#128467;', label: 'التقويم الدراسي', hint: 'إدارة العام الدراسي والفصول والامتحانات والعطلات' },
      { id: 'campuses', icon: '&#127963;', label: 'المجمعات', hint: 'إدارة مجمعات وفروع الجامعة', roles: ['admin'] },
      { id: 'colleges', icon: '&#127963;', label: 'الكليات', hint: 'إدارة الكليات والأقسام الأكاديمية', roles: ['admin'] },
      { id: 'courses', icon: '&#128218;', label: 'بنك المقررات', hint: 'عرض وإضافة وتعديل المقررات الدراسية' },
      { id: 'plans', icon: '&#128203;', label: 'الخطط الدراسية', hint: 'إدارة خطط المناهج لكل قسم ومستوى' },
      { id: 'cohorts', icon: '&#127979;', label: 'الدفعات', hint: 'إدارة الدفعات الدراسية وترتيب المقررات' },
      { id: 'instructors', icon: '&#128105;&#8205;&#127979;', label: 'الأساتذة', hint: 'إدارة بيانات الأساتذة ومساعدي التدريس' },
      { id: 'reports', icon: '&#128196;', label: 'التقارير', hint: 'توليد وتصدير تقارير سير الدراسة الأسبوعية' },
      { id: 'users', icon: '&#128101;', label: 'المستخدمين', hint: 'إدارة حسابات المستخدمين والصلاحيات', roles: ['admin'] }
    ];

    // Sidebar items
    const sidebarItems = [
      { id: 'assignments', icon: '&#128197;', label: 'تعيين التدريس', hint: 'تعيين الأساتذة والمقررات لكل دفعة', roles: ['admin', 'coordinator', 'dean', 'supervisor'] },
      { id: 'schedules', icon: '&#128197;', label: 'جداول المحاضرات', hint: 'إدخال جداول المحاضرات الأسبوعية', roles: ['admin', 'coordinator', 'dean', 'supervisor'] },
      { id: 'attendance', icon: '&#128100;', label: 'المحاضرات', hint: 'متابعة حضور وغياب الأساتذة يومياً', roles: ['admin', 'coordinator', 'dean', 'supervisor'] },
      { id: 'taAttendance', icon: '&#129333;', label: 'المعامل', hint: 'متابعة حضور وغياب مساعدي التدريس يومياً', roles: ['admin', 'coordinator', 'dean', 'supervisor'] },
      { id: 'settings', icon: '&#9881;&#65039;', label: 'الإعدادات', hint: 'تغيير كلمة المرور وتعديل الاسم الشخصي' }
    ];

    // Build top navbar
    const navEl = document.getElementById('nav-links');
    navEl.innerHTML = '';
    for (const item of topNavItems) {
      if (item.roles && !item.roles.includes(role)) continue;
      navEl.innerHTML += `<li class="nav-item">
        <a class="nav-link" href="#${item.id}"
           data-bs-toggle="tooltip" data-bs-placement="bottom" title="${item.hint}">
          <span class="nav-icon">${item.icon}</span>
          <span class="nav-label">${item.label}</span>
        </a>
      </li>`;
    }

    // Build sidebar
    const sidebarEl = document.getElementById('sidebar-links');
    sidebarEl.innerHTML = '';
    for (const item of sidebarItems) {
      if (item.roles && !item.roles.includes(role)) continue;
      sidebarEl.innerHTML += `<li class="sidebar-item">
        <a class="sidebar-link" href="#${item.id}" title="${item.hint}">
          <span class="sidebar-icon">${item.icon}</span>
          <span class="sidebar-label">${item.label}</span>
        </a>
      </li>`;
    }

    // Initialize Bootstrap tooltips
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => {
      new bootstrap.Tooltip(el);
    });

    document.getElementById('user-display').innerHTML = `${Auth.user.full_name}`;
  },

  navigate() {
    const hash = window.location.hash.slice(1) || 'dashboard';
    App.currentRoute = hash;
    document.querySelectorAll('.nav-link, .sidebar-link').forEach(el => {
      el.classList.toggle('active', el.getAttribute('href') === '#' + hash);
    });
    const route = App.routes[hash];
    if (!route) {
      document.getElementById('app-content').innerHTML = '<div class="text-center py-5"><h4>صفحة غير موجودة</h4></div>';
      return;
    }
    if (!route.roles.includes(Auth.getRole())) {
      document.getElementById('app-content').innerHTML = '<div class="text-center py-5"><h4>ليس لديك صلاحية للوصول لهذه الصفحة</h4></div>';
      return;
    }
    route.handler();
  },

  showDashboard() {
    const role = Auth.getRole();

    const tiles = [
      { icon: '&#127963;', label: 'الكليات', stat: 'stat-colleges', color: '#1a5276', bg: 'linear-gradient(135deg,#1a5276,#2980b9)' },
      { icon: '&#128218;', label: 'المقررات', stat: 'stat-courses', color: '#1e8449', bg: 'linear-gradient(135deg,#1e8449,#27ae60)' },
      { icon: '&#127979;', label: 'الدفعات', stat: 'stat-cohorts', color: '#0b5345', bg: 'linear-gradient(135deg,#0b5345,#148f77)' },
      { icon: '&#128105;&#8205;&#127979;', label: 'الأساتذة', stat: 'stat-instructors', color: '#7d6608', bg: 'linear-gradient(135deg,#7d6608,#9c640c)' },
      { icon: '&#128197;', label: 'الإدخال الأسبوعي', stat: 'stat-weekly', color: '#6c3483', bg: 'linear-gradient(135deg,#6c3483,#8e44ad)', route: 'weekly', roles: ['admin','coordinator','supervisor'] },
      { icon: '&#128467;', label: 'التقويم الدراسي', stat: 'stat-calendar', color: '#0e6655', bg: 'linear-gradient(135deg,#0e6655,#16a085)', route: 'calendar' },
      { icon: '&#128196;', label: 'التقارير', stat: 'stat-reports', color: '#922b21', bg: 'linear-gradient(135deg,#922b21,#c0392b)', route: 'reports' },
      { icon: '&#128203;', label: 'الخطط الدراسية', stat: 'stat-plans', color: '#1b4f72', bg: 'linear-gradient(135deg,#1b4f72,#2e86c1)', route: 'plans' },
      { icon: '&#128101;', label: 'المستخدمين', stat: 'stat-users', color: '#4a235a', bg: 'linear-gradient(135deg,#4a235a,#7d3c98)', route: 'users', roles: ['admin'] }
    ];

    let tilesHtml = '<div class="row g-3 mb-4">';
    for (const t of tiles) {
      if (t.roles && !t.roles.includes(role)) continue;
      const clickable = t.route ? `onclick="window.location.hash='${t.route}'" style="cursor:pointer"` : '';
      tilesHtml += `
        <div class="col-6 col-md-4 col-lg-3">
          <div class="dash-tile" ${clickable} style="background:${t.bg}">
            <div class="dash-tile-icon">${t.icon}</div>
            <div class="dash-tile-stat" id="${t.stat}">-</div>
            <div class="dash-tile-label">${t.label}</div>
          </div>
        </div>`;
    }
    tilesHtml += '</div>';

    document.getElementById('app-content').innerHTML = tilesHtml;

    // Load stats
    API.get('/colleges').then(d => { const e = document.getElementById('stat-colleges'); if (e) e.textContent = d.length || 0; }).catch(() => {});
    API.get('/courses').then(d => { const e = document.getElementById('stat-courses'); if (e) e.textContent = d.length || 0; }).catch(() => {});
    API.get('/cohorts').then(d => { const e = document.getElementById('stat-cohorts'); if (e) e.textContent = d.length || 0; }).catch(() => {});
    API.get('/instructors').then(d => { const e = document.getElementById('stat-instructors'); if (e) e.textContent = d.length || 0; }).catch(() => {});
    API.get('/weekly-periods').then(d => { const e = document.getElementById('stat-weekly'); if (e) e.textContent = d.length || 0; }).catch(() => {});
    API.get('/academic-calendar/years').then(d => { const e = document.getElementById('stat-calendar'); if (e) e.textContent = (d.find(y => y.is_active) || d[0] || {}).name_ar || (d.length || 0); }).catch(() => {});
    API.get('/curriculum-plans').then(d => { const e = document.getElementById('stat-plans'); if (e) e.textContent = d.length || 0; }).catch(() => {});
    API.get('/weekly-entries').then(d => { const e = document.getElementById('stat-reports'); if (e) e.textContent = d.length || 0; }).catch(() => {});
    API.get('/auth/users').then(d => { const e = document.getElementById('stat-users'); if (e) e.textContent = d.length || 0; }).catch(() => {});
  },

  usersState: { users: [], search: '', role: '', status: '', tab: 'users' },

  umEsc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  },

  async showUsers() {
    const el = document.getElementById('app-content');
    el.innerHTML = `
      <div class="um-loading">
        <div class="spinner-border text-primary mb-3" role="status"><span class="visually-hidden">جاري التحميل</span></div>
        <p class="text-muted mb-0">جاري تحميل بيانات المستخدمين...</p>
      </div>`;
    try {
      App.usersState.users = await API.get('/auth/users');
      App.umRenderScreen();
    } catch (e) {
      el.innerHTML = `
        <div class="card um-empty-state">
          <div class="card-body text-center py-5">
            <div class="um-empty-icon">&#9888;&#65039;</div>
            <h5 class="mb-2">تعذر تحميل قائمة المستخدمين</h5>
            <p class="text-muted mb-3">${App.umEsc(e.message)}</p>
            <button class="btn btn-primary" onclick="App.showUsers()">&#8635; إعادة المحاولة</button>
          </div>
        </div>`;
    }
  },

  umRenderScreen() {
    const st = App.usersState;
    const total = st.users.length;
    const activeCount = st.users.filter(u => u.is_active).length;
    const adminsCount = st.users.filter(u => u.role === 'admin').length;

    const stats = [
      { id: 'total', cls: 'um-stat-total', icon: '&#128101;', label: 'إجمالي المستخدمين', value: total },
      { id: 'active', cls: 'um-stat-active', icon: '&#9989;', label: 'مستخدمون نشطون', value: activeCount },
      { id: 'inactive', cls: 'um-stat-inactive', icon: '&#128373;&#65039;', label: 'حسابات معطّلة', value: total - activeCount },
      { id: 'admins', cls: 'um-stat-admins', icon: '&#128081;', label: 'مسؤولو النظام', value: adminsCount }
    ];
    let statsHtml = '';
    for (const s of stats) {
      statsHtml += `
        <div class="col-6 col-lg-3">
          <div class="um-stat-card ${s.cls}">
            <span class="um-stat-icon">${s.icon}</span>
            <span class="um-stat-value" id="um-stat-${s.id}">${s.value}</span>
            <span class="um-stat-label">${s.label}</span>
          </div>
        </div>`;
    }

    document.getElementById('app-content').innerHTML = `
      <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
        <div>
          <h4 class="mb-1">&#128101; إدارة المستخدمين والصلاحيات</h4>
          <span class="text-muted small">إدارة حسابات النظام والأدوار ومتابعة صلاحيات الوصول</span>
        </div>
        <button class="btn btn-primary um-btn-add" onclick="App.showAddUser()">&#10133; إضافة مستخدم</button>
      </div>
      <div class="row g-2 g-md-3 mb-3">${statsHtml}</div>
      <ul class="nav nav-tabs um-tabs">
        <li class="nav-item">
          <button class="nav-link${st.tab === 'roles' ? '' : ' active'}" type="button" onclick="App.umSetTab('users')">&#128100; المستخدمون <span class="um-tab-badge" id="um-tab-users-badge">${total}</span></button>
        </li>
        <li class="nav-item">
          <button class="nav-link${st.tab === 'roles' ? ' active' : ''}" type="button" onclick="App.umSetTab('roles')">&#128273; الأدوار والصلاحيات</button>
        </li>
      </ul>
      <div id="um-tab-users"${st.tab === 'roles' ? ' class="d-none"' : ''}>
        <div class="card um-toolbar mb-3">
          <div class="card-body py-2">
            <div class="row g-2 align-items-center">
              <div class="col-lg-4 col-md-5 col-12">
                <input type="search" id="um-search" class="form-control form-control-sm" placeholder="&#128269; بحث بالاسم أو اسم المستخدم..." value="${App.umEsc(st.search)}" oninput="App.umOnSearch(this.value)">
              </div>
              <div class="col-lg col-md-2 col-sm-4 col-6">
                <select id="um-role-filter" class="form-select form-select-sm" onchange="App.umSetFilter('role', this.value)">
                  <option value="">كل الأدوار</option>
                  <option value="admin"${st.role === 'admin' ? ' selected' : ''}>مسؤول النظام</option>
                  <option value="coordinator"${st.role === 'coordinator' ? ' selected' : ''}>منسّق قسم</option>
                  <option value="dean"${st.role === 'dean' ? ' selected' : ''}>عميد الكلية</option>
                  <option value="supervisor"${st.role === 'supervisor' ? ' selected' : ''}>مشرف</option>
                  <option value="viewer"${st.role === 'viewer' ? ' selected' : ''}>مشاهد</option>
                </select>
              </div>
              <div class="col-lg col-md-2 col-sm-4 col-6">
                <select id="um-status-filter" class="form-select form-select-sm" onchange="App.umSetFilter('status', this.value)">
                  <option value="">كل الحالات</option>
                  <option value="active"${st.status === 'active' ? ' selected' : ''}>نشط</option>
                  <option value="inactive"${st.status === 'inactive' ? ' selected' : ''}>معطّل</option>
                </select>
              </div>
              <div class="col-lg-auto col-md-auto col-sm-4 col-12">
                <span class="badge um-count-badge" id="um-count-badge"></span>
              </div>
            </div>
          </div>
        </div>
        <div id="um-table-wrap"></div>
      </div>
      <div id="um-tab-roles"${st.tab === 'roles' ? '' : ' class="d-none"'}></div>`;
    App.umRenderTable();
    App.umRenderRolesTab();
  },

  umSetTab(tab) {
    App.usersState.tab = tab;
    const usersPane = document.getElementById('um-tab-users');
    const rolesPane = document.getElementById('um-tab-roles');
    if (!usersPane || !rolesPane) return;
    usersPane.classList.toggle('d-none', tab !== 'users');
    rolesPane.classList.toggle('d-none', tab !== 'roles');
    document.querySelectorAll('.um-tabs .nav-link')
      .forEach((b, i) => b.classList.toggle('active', i === (tab === 'roles' ? 1 : 0)));
  },

  umOnSearch(v) {
    App.usersState.search = v;
    App.umRenderTable();
  },

  umSetFilter(key, v) {
    App.usersState[key] = v;
    App.umRenderTable();
  },

  umClearFilters() {
    App.usersState.search = '';
    App.usersState.role = '';
    App.usersState.status = '';
    App.umRenderScreen();
  },

  umFilteredUsers() {
    const st = App.usersState;
    const q = st.search.trim().toLowerCase();
    return st.users.filter(u => {
      if (q && !(u.full_name || '').toLowerCase().includes(q) && !(u.username || '').toLowerCase().includes(q)) return false;
      if (st.role && u.role !== st.role) return false;
      if (st.status === 'active' && !u.is_active) return false;
      if (st.status === 'inactive' && u.is_active) return false;
      return true;
    });
  },

  umUpdateStats() {
    const users = App.usersState.users;
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set('um-stat-total', users.length);
    set('um-stat-active', users.filter(u => u.is_active).length);
    set('um-stat-inactive', users.filter(u => !u.is_active).length);
    set('um-stat-admins', users.filter(u => u.role === 'admin').length);
    set('um-tab-users-badge', users.length);
  },

  umRenderTable() {
    const wrap = document.getElementById('um-table-wrap');
    if (!wrap) return;
    const list = App.umFilteredUsers();
    const badge = document.getElementById('um-count-badge');
    if (badge) badge.textContent = `النتائج: ${list.length} من ${App.usersState.users.length}`;

    if (list.length === 0) {
      wrap.innerHTML = `
        <div class="card um-empty-state">
          <div class="card-body text-center py-5">
            <div class="um-empty-icon">&#128269;</div>
            <h5 class="mb-2">لا توجد نتائج مطابقة</h5>
            <p class="text-muted mb-3">لم يتم العثور على مستخدمين يطابقون معايير البحث أو الفلترة الحالية</p>
            <button class="btn btn-outline-primary btn-sm" onclick="App.umClearFilters()">&times; مسح عوامل التصفية</button>
          </div>
        </div>`;
      return;
    }

    let html = `
      <div class="table-responsive um-table-card">
        <table class="table table-sm table-bordered table-hover align-middle mb-0 um-table">
          <thead>
            <tr>
              <th>المستخدم</th>
              <th>الدور</th>
              <th>القسم</th>
              <th>المجمع</th>
              <th>الكلية</th>
              <th>آخر دخول</th>
              <th class="center">الحالة</th>
              <th class="center" style="width:150px">إجراءات</th>
            </tr>
          </thead>
          <tbody>`;

    for (const u of list) {
      const isMe = !!(Auth.user && u.id == Auth.user.id);
      const initial = App.umEsc((u.full_name || '?').trim().charAt(0));
      const lastLogin = u.last_login
        ? new Date(u.last_login).toLocaleString('ar')
        : '<span class="text-muted fst-italic">لم يسجل دخول بعد</span>';
      const toggleTitle = u.is_active ? 'تعطيل الحساب ومنعه من الدخول' : 'تفعيل الحساب';
      html += `
        <tr class="${isMe ? 'um-row-me' : ''}">
          <td>
            <div class="d-flex align-items-center gap-2">
              <div class="user-avatar um-avatar-${App.umEsc(u.role)}">${initial}</div>
              <div class="user-info">
                <strong>${App.umEsc(u.full_name)}${isMe ? ' <span class="um-me-badge">أنت</span>' : ''}</strong>
                <small>@${App.umEsc(u.username)}</small>
              </div>
            </div>
          </td>
          <td><span class="badge bg-${u.role === 'admin' ? 'danger' : u.role === 'coordinator' ? 'warning' : u.role === 'dean' ? 'info' : u.role === 'supervisor' ? 'success' : 'secondary'}">${Auth.roleLabel(u.role)}</span></td>
          <td>${u.department_code ? `<span class="um-dept-chip">${App.umEsc(u.department_code)}</span>` : '<span class="text-muted">&mdash;</span>'}</td>
          <td>${u.campus_name ? `<span class="um-dept-chip">${App.umEsc(u.campus_name)}</span>` : '<span class="text-muted">&mdash;</span>'}</td>
          <td>${u.college_name ? `<span class="um-dept-chip">${App.umEsc(u.college_name)}</span>` : '<span class="text-muted">&mdash;</span>'}</td>
          <td class="small">${lastLogin}</td>
          <td class="center">${u.is_active ? '<span class="badge bg-success">نشط</span>' : '<span class="badge bg-secondary">معطّل</span>'}</td>
          <td class="text-nowrap center">
            ${isMe
              ? `<button class="btn btn-sm btn-secondary btn-action" disabled title="حسابك الحالي - لا يمكن تعطيله أو حذفه">&#128274;</button>`
              : `
            <button class="btn btn-sm btn-warning btn-action" data-bs-toggle="tooltip" data-bs-placement="top" title="تعديل البيانات" onclick="App.showEditUser(${u.id})">&#9998;&#65039;</button>
            <button class="btn btn-sm btn-${u.is_active ? 'outline-danger' : 'success'} btn-action" data-bs-toggle="tooltip" data-bs-placement="top" title="${toggleTitle}" onclick="App.toggleUser(${u.id}, ${!u.is_active})">${u.is_active ? '&#128164;' : '&#9989;'}</button>
            <button class="btn btn-sm btn-danger btn-action" data-bs-toggle="tooltip" data-bs-placement="top" title="حذف المستخدم نهائياً" onclick="App.deleteUser(${u.id})">&#128465;&#65039;</button>`}
          </td>
        </tr>`;
    }

    html += '</tbody></table></div>';
    wrap.innerHTML = html;

    wrap.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => new bootstrap.Tooltip(el));
  },

  umRenderRolesTab() {
    const pane = document.getElementById('um-tab-roles');
    if (!pane) return;
    const st = App.usersState;

    const rolesMeta = [
      { key: 'admin', color: '#7d3c98', icon: '&#128081;', name: 'مسؤول النظام', desc: 'صلاحية كاملة على جميع أقسام النظام وإدارة المستخدمين' },
      { key: 'coordinator', color: '#ca6f1e', icon: '&#128203;', name: 'منسّق قسم', desc: 'إدارة البيانات التشغيلية لقسمه ضمن كليته ومجمعه المحددين دون إدارة المستخدمين أو الكليات' },
      { key: 'dean', color: '#2874a6', icon: '&#127979;', name: 'عميد الكلية', desc: 'إدارة بيانات كليته في جميع المجمعات (تعيين، جداول، حضور، تقارير) دون الوصول لكليات أخرى' },
      { key: 'supervisor', color: '#1e8449', icon: '&#128737;', name: 'مشرف', desc: 'إدارة بيانات كل أقسام كليته ضمن مجمع واحد محدد (تعيين، جداول، حضور، تقارير) دون الوصول لمجمعات أو كليات أخرى' },
      { key: 'viewer', color: '#148f77', icon: '&#128065;', name: 'مشاهد', desc: 'عرض واطلاع فقط على البيانات والتقارير' }
    ];

    let cardsHtml = '<div class="row g-3 mb-4">';
    for (const r of rolesMeta) {
      const count = st.users.filter(u => u.role === r.key).length;
      cardsHtml += `
        <div class="col-md-4">
          <div class="um-role-card" style="--um-role-color:${r.color}">
            <div class="um-role-head">
              <span class="um-role-icon">${r.icon}</span>
              <div>
                <div class="um-role-name">${r.name}</div>
                <div class="um-role-count">${count} ${count === 1 ? 'مستخدم' : 'مستخدمين'}</div>
              </div>
            </div>
            <p class="um-role-desc mb-0">${r.desc}</p>
          </div>
        </div>`;
    }
    cardsHtml += '</div>';

    const sections = [
      ['dashboard', 'الرئيسية'],
      ['colleges', 'الكليات'],
      ['courses', 'بنك المقررات'],
      ['plans', 'الخطط الدراسية'],
      ['cohorts', 'الدفعات'],
      ['instructors', 'الأساتذة'],
      ['reports', 'التقارير'],
      ['assignments', 'تعيين التدريس'],
      ['schedules', 'جداول المحاضرات'],
      ['attendance', 'حضور الأساتذة'],
      ['taAttendance', 'حضور مساعدي التدريس'],
      ['calendar', 'التقويم الدراسي'],
      ['users', 'إدارة المستخدمين']
    ];

    let rowsHtml = '';
    for (const [key, label] of sections) {
      const route = App.routes[key];
      rowsHtml += `<tr><td class="um-section-name">${label}<span class="um-route-key">${key}</span></td>${rolesMeta.map(r =>
        `<td class="center">${route && route.roles.includes(r.key) ? '<span class="um-perm-yes">&#10004;</span>' : '<span class="um-perm-no">&mdash;</span>'}</td>`
      ).join('')}</tr>`;
    }

    pane.innerHTML = `
      ${cardsHtml}
      <div class="card um-matrix-card">
        <div class="card-header bg-white border-bottom-0 pb-0">
          <strong>&#128273; مصفوفة الصلاحيات حسب الدور</strong>
        </div>
        <div class="card-body pt-2">
          <div class="table-responsive">
            <table class="table table-sm table-bordered table-hover align-middle mb-0 um-matrix">
              <thead>
                <tr>
                  <th style="width:40%">القسم داخل النظام</th>
                  ${rolesMeta.map(r => `<th class="center">${r.icon} ${r.name}</th>`).join('')}
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
          <p class="um-matrix-note mb-0">&#8505; هذه المصفوفة للعرض فقط وتعكس إعدادات الصلاحيات الفعلية المضبوطة حالياً في النظام.</p>
        </div>
      </div>`;
  },

  umOpenModal(id, title, bodyHtml, saveLabel, saveAction) {
    App.umCloseModal(id);
    const holder = document.createElement('div');
    holder.innerHTML = `
      <div class="modal fade um-modal" id="${id}" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">${title}</h5>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="إغلاق"></button>
            </div>
            <div class="modal-body">${bodyHtml}</div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إلغاء</button>
              <button type="button" class="btn btn-primary" onclick="${saveAction}">${saveLabel}</button>
            </div>
          </div>
        </div>
      </div>`;
    const el = holder.firstElementChild;
    document.body.appendChild(el);
    const modal = new bootstrap.Modal(el);
    el.addEventListener('hidden.bs.modal', () => {
      modal.dispose();
      el.remove();
    });
    modal.show();
  },

  umCloseModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    bootstrap.Modal.getOrCreateInstance(el).hide();
  },

  umRefresh() {
    API.get('/auth/users').then(users => {
      App.usersState.users = users;
      App.umUpdateStats();
      App.umRenderTable();
      App.umRenderRolesTab();
    }).catch(e => alert(e.message));
  },

  campusOptions(selected) {
    const list = CampusesModule.state.list;
    let opts = '<option value="">بدون مجمع</option>';
    for (const c of list) {
      if (!c.is_active) continue;
      opts += `<option value="${c.id}"${c.id == selected ? ' selected' : ''}>${c.name_ar}</option>`;
    }
    return opts;
  },

  async collegeOptions(selected) {
    let opts = '<option value="">بدون كلية</option>';
    try {
      const colleges = await API.get('/colleges');
      for (const c of colleges) {
        opts += `<option value="${c.id}"${c.id == selected ? ' selected' : ''}>${c.name_ar}</option>`;
      }
    } catch (e) { /* ignore */ }
    return opts;
  },

  async showAddUser() {
    const collegeOpts = await App.collegeOptions('');
    const body = `
      <div class="row g-3">
        <div class="col-md-6">
          <label class="form-label">اسم المستخدم <span class="text-danger">*</span></label>
          <input type="text" class="form-control" id="um-add-username" placeholder="مثال: ahmad.ali">
        </div>
        <div class="col-md-6">
          <label class="form-label">كلمة المرور <span class="text-danger">*</span></label>
          <input type="password" class="form-control" id="um-add-password" placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;">
        </div>
        <div class="col-12">
          <label class="form-label">الاسم الكامل <span class="text-danger">*</span></label>
          <input type="text" class="form-control" id="um-add-fullname" placeholder="الاسم الثلاثي للمستخدم">
        </div>
        <div class="col-md-6">
          <label class="form-label">الدور <span class="text-danger">*</span></label>
          <select class="form-select" id="um-add-role">
            <option value="viewer">مشاهد</option>
            <option value="coordinator">منسّق قسم</option>
            <option value="dean">عميد الكلية</option>
            <option value="supervisor">مشرف</option>
            <option value="admin">مسؤول النظام</option>
          </select>
        </div>
        <div class="col-md-6">
          <label class="form-label">المجمع</label>
          <select class="form-select" id="um-add-campus">${App.campusOptions('')}</select>
          <div class="form-text">اختياري - حدد مجمع المنسّق ليكون مقيداً به تلقائياً</div>
        </div>
        <div class="col-md-6">
          <label class="form-label">الكلية</label>
          <select class="form-select" id="um-add-college">${collegeOpts}</select>
          <div class="form-text">مطلوب للمنسّق وعميد الكلية - يحدد نطاق بيانات المستخدم</div>
        </div>
        <div class="col-md-6">
          <label class="form-label">رمز القسم</label>
          <input type="text" class="form-control" id="um-add-dept" placeholder="CS, IS, IT">
          <div class="form-text">اختياري - يُستخدم أساساً لتحديد قسم المنسّق</div>
        </div>
      </div>`;
    App.umOpenModal('um-add-modal', '&#10133; إضافة مستخدم جديد', body, 'حفظ المستخدم', 'App.saveUser()');
  },

  async showEditUser(id) {
    const u = App.usersState.users.find(x => x.id == id);
    if (!u) return;
    const collegeOpts = await App.collegeOptions(u.college_id);
    const body = `
      <input type="hidden" id="um-edit-id" value="${u.id}">
      <div class="um-edit-head">
        <div class="user-avatar um-avatar-${App.umEsc(u.role)}">${App.umEsc((u.full_name || '?').trim().charAt(0))}</div>
        <div class="user-info">
          <strong>${App.umEsc(u.full_name)}</strong>
          <small>@${App.umEsc(u.username)}</small>
        </div>
        ${u.is_active ? '<span class="badge bg-success">نشط</span>' : '<span class="badge bg-secondary">معطّل</span>'}
      </div>
      <div class="row g-3">
        <div class="col-md-6">
          <label class="form-label">الاسم الكامل</label>
          <input type="text" class="form-control" id="um-edit-fullname" value="${App.umEsc(u.full_name)}">
        </div>
        <div class="col-md-6">
          <label class="form-label">الدور</label>
          <select class="form-select" id="um-edit-role">
            <option value="viewer"${u.role === 'viewer' ? ' selected' : ''}>مشاهد</option>
            <option value="coordinator"${u.role === 'coordinator' ? ' selected' : ''}>منسّق قسم</option>
            <option value="dean"${u.role === 'dean' ? ' selected' : ''}>عميد الكلية</option>
            <option value="supervisor"${u.role === 'supervisor' ? ' selected' : ''}>مشرف</option>
            <option value="admin"${u.role === 'admin' ? ' selected' : ''}>مسؤول النظام</option>
          </select>
        </div>
        <div class="col-md-6">
          <label class="form-label">المجمع</label>
          <select class="form-select" id="um-edit-campus">${App.campusOptions(u.campus_id)}</select>
          <div class="form-text">اختياري - حدد مجمع المنسّق ليكون مقيداً به تلقائياً</div>
        </div>
        <div class="col-md-6">
          <label class="form-label">الكلية</label>
          <select class="form-select" id="um-edit-college">${collegeOpts}</select>
          <div class="form-text">مطلوب للمنسّق وعميد الكلية - يحدد نطاق بيانات المستخدم</div>
        </div>
        <div class="col-md-6">
          <label class="form-label">رمز القسم</label>
          <input type="text" class="form-control" id="um-edit-dept" value="${App.umEsc(u.department_code || '')}" placeholder="CS, IS, IT">
          <div class="form-text">اختياري - يُستخدم أساساً لتحديد قسم المنسّق</div>
        </div>
        <div class="col-md-6">
          <label class="form-label">كلمة المرور الجديدة</label>
          <input type="password" class="form-control" id="um-edit-password" placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;">
          <div class="form-text">اتركها فارغة لعدم التغيير</div>
        </div>
      </div>`;
    App.umOpenModal('um-edit-modal', `&#9998;&#65039; تعديل بيانات المستخدم`, body, 'حفظ التعديلات', 'App.updateUser()');
  },

  async saveUser() {
    const data = {
      username: document.getElementById('um-add-username').value.trim(),
      password: document.getElementById('um-add-password').value,
      full_name: document.getElementById('um-add-fullname').value.trim(),
      role: document.getElementById('um-add-role').value,
      department_code: document.getElementById('um-add-dept').value.trim() || null,
      campus_id: document.getElementById('um-add-campus').value || null,
      college_id: document.getElementById('um-add-college').value || null
    };
    if (!data.username || !data.password || !data.full_name) { alert('يرجى ملء جميع الحقول الإلزامية المميزة بنجمة'); return; }
    try {
      await API.post('/auth/users', data);
      App.umCloseModal('um-add-modal');
      alert(`تمت إضافة المستخدم "${data.full_name}" بنجاح`);
      App.umRefresh();
    } catch (e) { alert(e.message); }
  },

  async updateUser() {
    const id = document.getElementById('um-edit-id').value;
    const data = {
      full_name: document.getElementById('um-edit-fullname').value.trim(),
      role: document.getElementById('um-edit-role').value,
      department_code: document.getElementById('um-edit-dept').value.trim() || null,
      campus_id: document.getElementById('um-edit-campus').value || null,
      college_id: document.getElementById('um-edit-college').value || null
    };
    const password = document.getElementById('um-edit-password').value;
    if (password) data.password = password;
    if (!data.full_name) { alert('يرجى إدخال الاسم الكامل'); return; }
    try {
      await API.put(`/auth/users/${id}`, data);
      App.umCloseModal('um-edit-modal');
      alert('تم تحديث بيانات المستخدم بنجاح');
      App.umRefresh();
    } catch (e) { alert(e.message); }
  },

  async toggleUser(id, isActive) {
    const u = App.usersState.users.find(x => x.id == id);
    if (!u) return;
    if (Auth.user && u.id == Auth.user.id) { alert('لا يمكنك تعطيل أو حذف حسابك الحالي'); return; }
    if (!isActive && !confirm(`هل أنت متأكد من تعطيل حساب "${u.full_name}"؟ سيتم منعه من تسجيل الدخول للنظام`)) return;
    try {
      await API.put(`/auth/users/${id}`, { is_active: isActive });
      alert(isActive ? 'تم تفعيل الحساب بنجاح' : 'تم تعطيل الحساب بنجاح');
      App.umRefresh();
    } catch (e) { alert(e.message); }
  },

  async deleteUser(id) {
    const u = App.usersState.users.find(x => x.id == id);
    if (!u) return;
    if (Auth.user && u.id == Auth.user.id) { alert('لا يمكنك تعطيل أو حذف حسابك الحالي'); return; }
    if (!confirm(`هل أنت متأكد من حذف المستخدم "${u.full_name}"؟ لا يمكن التراجع عن هذا الإجراء`)) return;
    try {
      await API.del(`/auth/users/${id}`);
      alert('تم حذف المستخدم بنجاح');
      App.umRefresh();
    } catch (e) { alert(e.message); }
  }
};

function cohortLabel(c) {
  const name = c.cohort_name || c.name || '';
  return c.campus_name ? name + ' (' + c.campus_name + ')' : name;
}

document.addEventListener('DOMContentLoaded', () => App.init());
