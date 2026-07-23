import { reactive, computed } from 'vue'
import * as api from '@/services/api'

const TOKEN_KEY = 'sc_token'
const USER_KEY = 'sc_user'

const state = reactive({
  user: JSON.parse(localStorage.getItem(USER_KEY) || 'null'),
  token: localStorage.getItem(TOKEN_KEY) || null,
})

function persist({ token, user }) {
  state.token = token
  state.user = user
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function useAuth() {
  return {
    user: computed(() => state.user),
    isLoggedIn: computed(() => Boolean(state.token)),
    displayName: computed(() => state.user?.firstName || 'Membre'),

    async login(credentials) {
      persist(await api.login(credentials))
    },

    async register(data) {
      persist(await api.register(data))
    },

    async updateSports(sports) {
      await api.updateFavoriteSports(sports)
      state.user = { ...state.user, favoriteSports: sports }
      localStorage.setItem(USER_KEY, JSON.stringify(state.user))
    },

    logout() {
      state.token = null
      state.user = null
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    },
  }
}

export const isAuthenticated = () => Boolean(state.token)
