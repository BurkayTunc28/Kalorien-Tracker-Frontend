<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')

async function handleLogin() {
  const response = await axios.post('http://127.0.0.1:8000/auth/login', {
    email: email.value,
    password: password.value
  })
  localStorage.setItem('access_token', response.data.access_token)
  console.log('Eingeloggt, Token gespeichert')
}
</script>

<template>
  <div>
    <h2>Login</h2>
    <form @submit.prevent="handleLogin">
      <div class="mb-3">
        <label class="form-label">E-Mail</label>
        <input type="email" class="form-control" v-model="email" />
      </div>
      <div class="mb-3">
        <label class="form-label">Passwort</label>
        <input type="password" class="form-control" v-model="password" />
      </div>
      <button type="submit" class="btn btn-primary">Login</button>
    </form>
  </div>
</template>