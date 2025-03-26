import { createApp } from 'vue'
import App from './App.vue'
import router from './router';
import 'primeicons/primeicons.css';
import './assets/style/main.css';
import $ from 'jquery'
import 'bootstrap'
import { BASE_API_URL } from '@/config';
window.$ = window.jQuery = $ 
const app = createApp(App);
app.config.globalProperties.$BASE_API_URL = BASE_API_URL;
app.use(router);
app.mount('#app');
