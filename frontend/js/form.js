const { createApp } = Vue;

const API_BASE = 'http://localhost:3000/api';

createApp({
  data() {
    return {
      view: 'login',
      loggedIn: false,
      message: '',
      messageType: 'success',
      registerForm: { username: '', email: '', password: '' },
      loginForm: { username: '', password: '' },
      currentUser: null,
      token: null
    };
  },

  mounted() {
    // If a token is already stored, try to restore the session
    const savedToken = localStorage.getItem('authToken');
    if (savedToken) {
      this.token = savedToken;
      this.fetchProfile();
    }
  },

  methods: {
    showMessage(text, type = 'success') {
      this.message = text;
      this.messageType = type;
      setTimeout(() => { this.message = ''; }, 4000);
    },

    async register() {
      try {
        const res = await fetch(`${API_BASE}/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(this.registerForm)
        });
        const data = await res.json();

        if (!res.ok) {
          this.showMessage(data.message || 'Registration failed.', 'error');
          return;
        }

        this.showMessage('Account created! You can now log in.', 'success');
        this.loginForm.username = this.registerForm.username;
        this.registerForm = { username: '', email: '', password: '' };
        this.view = 'login';
      } catch (err) {
        console.error(err);
        this.showMessage('Could not reach the server.', 'error');
      }
    },

    async login() {
      try {
        const res = await fetch(`${API_BASE}/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(this.loginForm)
        });
        const data = await res.json();

        if (!res.ok) {
          this.showMessage(data.message || 'Login failed.', 'error');
          return;
        }

        this.token = data.token;
        localStorage.setItem('authToken', this.token);
        this.loginForm = { username: '', password: '' };
        await this.fetchProfile();
      } catch (err) {
        console.error(err);
        this.showMessage('Could not reach the server.', 'error');
      }
    },

    async fetchProfile() {
      try {
        const res = await fetch(`${API_BASE}/profile`, {
          headers: { 'Authorization': `Bearer ${this.token}` }
        });
        const data = await res.json();

        if (!res.ok) {
          // Token invalid or expired - clear it
          localStorage.removeItem('authToken');
          this.token = null;
          this.loggedIn = false;
          return;
        }

        this.currentUser = data.user;
        this.loggedIn = true;
      } catch (err) {
        console.error(err);
        this.showMessage('Could not reach the server.', 'error');
      }
    },

    async logout() {
      try {
        await fetch(`${API_BASE}/logout`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${this.token}` }
        });
      } catch (err) {
        console.error(err);
      }
      localStorage.removeItem('authToken');
      this.token = null;
      this.loggedIn = false;
      this.currentUser = null;
      this.view = 'login';
      this.showMessage('You have been logged out.', 'success');
    },

    formatDate(dateStr) {
      if (!dateStr) return '';
      return new Date(dateStr).toLocaleDateString();
    }
  }
}).mount('#app');
