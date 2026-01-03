import { createApp } from 'vue'
import { createPinia } from 'pinia' // Import Pinia
import App from './App.vue'
import './styles.css'

const app = createApp(App)

app.use(createPinia()) // Tell Vue to use the store system
app.mount('#app')