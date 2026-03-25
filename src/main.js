import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { vAnimate } from './directives/scrollAnimate'

const app = createApp(App)
app.directive('animate', vAnimate)
app.use(router)
app.mount('#app')
