import { defineStore } from 'pinia';
import api from '../services/api';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token'),
    user: null,
    permissions: [],
  }),

  actions: {
    async login(email, password) {
      const res = await api.post('/login', { email, password });

      this.token = res.data.token;
      localStorage.setItem('token', this.token);

      api.defaults.headers.common.Authorization = `Bearer ${this.token}`;

      await this.fetchMe();
    },

    async fetchMe() {
      if (!this.token) return;

      try {
        api.defaults.headers.common.Authorization = `Bearer ${this.token}`;

        const me = await api.get('/me');

        this.user = me.data;
        this.permissions = me.data.permissions || [];
      } catch (err) {
        // token invalid / expired
        this.logout();
      }
    },

    can(permission) {
      return this.permissions.includes(permission);
    },

    logout() {
      this.token = null;
      this.user = null;
      this.permissions = [];
      localStorage.removeItem('token');
      delete api.defaults.headers.common.Authorization;
    },
  },
});
