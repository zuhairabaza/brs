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

  async get(url) { return this.request('GET', url); },
  async post(url, data) { return this.request('POST', url, data); },
  async put(url, data) { return this.request('PUT', url, data); },
  async del(url) { return this.request('DELETE', url); }
};
