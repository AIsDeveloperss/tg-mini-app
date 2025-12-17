import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const app = createApp(App)
const pinia = createPinia()

const tg = window.Telegram?.WebApp

if (tg) {
  tg.ready()
  tg.expand()
}

app.provide('tg', tg)
app.config.globalProperties.$tg = tg

app.use(pinia)
app.mount('#app')
