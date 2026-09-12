import './assets/main.css'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Foods from './components/Foods.vue'
import Login from './components/Login.vue'
import NewFood from './components/NewFood.vue'



axios.defaults.baseURL = 'http://127.0.0.1:8000'

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

const routes = [
  { path: '/', component: Foods },
  { path: '/login', component: Login },
  { path: '/foods/new', component: NewFood }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

createApp(App).use(router).mount('#app')