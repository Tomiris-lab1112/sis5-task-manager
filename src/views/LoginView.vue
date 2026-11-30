<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { LockOutlined, MailOutlined, CheckCircleOutlined } from '@ant-design/icons-vue'
import { useAuthStore } from '../stores/auth.js'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()
const email = ref('student@taskflow.com')
const password = ref('')
const loading = ref(false)

function submitLogin() {
  loading.value = true
  try {
    auth.login(email.value, password.value)
    message.success('Logged in successfully!')
    const redirect = route.query.redirect
    router.replace(typeof redirect === 'string' && redirect.startsWith('/') && !redirect.startsWith('//') ? redirect : '/')
  } catch (error) {
    message.error(error.message)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-logo"><span class="brand-mark">✓</span><span>task<span class="brand-emphasis">flow</span></span></div>
      <div class="login-pill"><CheckCircleOutlined /> SIS 6 · Vue Authorization</div>
      <h1>Welcome back</h1>
      <p class="login-subtitle">Sign in to access your task management workspace.</p>
      <a-form
        :model="{ email, password }"
        layout="vertical"
        @finish="submitLogin"
>
        <a-form-item label="Email" name="email"><a-input v-model:value="email" size="large" placeholder="Email" type="email"><template #prefix><MailOutlined /></template></a-input></a-form-item>
        <a-form-item label="Password" name="password"><a-input-password v-model:value="password" size="large" placeholder="Password"><template #prefix><LockOutlined /></template></a-input-password></a-form-item>
        <a-button type="primary" block size="large" html-type="submit" :loading="loading">Log in</a-button>
      </a-form>
      <div class="demo-credentials"><strong>Demo login</strong><span>Email: student@taskflow.com</span><span>Password: Vue12345!</span></div>
      <p class="demo-warning">Educational example: token is generated in the browser. No backend authentication is used.</p>
    </div>
  </div>
</template>
