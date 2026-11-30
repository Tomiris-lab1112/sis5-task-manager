import { defineStore } from 'pinia'

const TOKEN_KEY = 'sis6-taskflow-auth-token'
const USER_KEY = 'sis6-taskflow-auth-user'

// SIS 6 demo only. A production app must verify credentials and issue tokens on a backend.
const DEMO_EMAIL = 'student@taskflow.com'
const DEMO_PASSWORD = 'Vue12345!'

function readStored(key) {
  try { return localStorage.getItem(key) }
  catch { return null }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: readStored(TOKEN_KEY) || '',
    user: readStored(USER_KEY) || '',
  }),
  getters: {
    isAuthenticated: state => Boolean(state.token),
  },
  actions: {
    login(email, password) {
      if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
        throw new Error('Incorrect email or password')
      }
      // An opaque example token, NOT a real signed or server-verified auth token.
      const token = `demo-${crypto.randomUUID()}`
      try {
        localStorage.setItem(TOKEN_KEY, token)
        localStorage.setItem(USER_KEY, DEMO_EMAIL)
      } catch {
        throw new Error('Browser storage is unavailable. Enable localStorage and try again.')
      }
      this.token = token
      this.user = DEMO_EMAIL
    },
    logout() {
      this.token = ''
      this.user = ''
      try {
        localStorage.removeItem(TOKEN_KEY)
        localStorage.removeItem(USER_KEY)
      } catch { /* Auth state is still cleared in Pinia. */ }
    },
  },
})
