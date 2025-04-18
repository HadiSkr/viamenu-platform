import { createApp } from 'vue'
import App from './App.vue'
import router from './router';
import 'primeicons/primeicons.css';
import './assets/style/main.css';
import './assets/style/popups.css';
import $ from 'jquery'
import 'bootstrap'
import { BASE_API_URL } from '@/config';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import AppHeader from '@/components/header_component.vue'
import NotyfPlugin from './plugins/notyf';
window.$ = $;
window.$ = window.jQuery = $ 
const app = createApp(App);
app.config.globalProperties.$BASE_API_URL = BASE_API_URL;
app.use(NotyfPlugin);
app.use(router);
app.component('AppHeader', AppHeader)
app.mount('#app');
