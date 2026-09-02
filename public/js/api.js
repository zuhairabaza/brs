const API = {
  getToken() {
    return localStorage.getItem('brs_token');
  },

  async request(method, url, data) {
    const opts = {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.getToken()}`
      }
    };
    if (data && method !== 'GET') opts.body = JSON.stringify(data);
    const res = await fetch(`/api${url}`, opts);
    if (res.status === 401) {
      Auth.logout();
      throw new Error('غير مصرح');
    }
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'خطأ غير معروف' }));
      throw new Error(err.error || 'خطأ في الخادم');
    }
    return res.json();
  },

  async get(url) {
    const campusId = Auth.currentCampusId();
    if (campusId) {
      const sep = url.includes('?') ? '&' : '?';
      url = `${url}${sep}campus_id=${campusId}`;
    }
    return this.request('GET', url);
  },
  async post(url, data) {
    const campusId = Auth.currentCampusId();
    let body = data || {};
    if (campusId && Auth.user && Auth.user.role !== 'coordinator') {
      body = { ...body, campus_id: campusId };
    }
    return this.request('POST', url, body);
  },
  async put(url, data) { return this.request('PUT', url, data); },
  async del(url) { return this.request('DELETE', url); }
};
