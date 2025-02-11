import { createRouter, createWebHistory } from 'vue-router';
import PosPage from '../components/PosPage.vue';
import LoginForm from '../components/LoginForm.vue';
import Dashboard from '../components/posDahsboard.vue';


const routes = [
  {
    path: '/home',
    name: 'Home',
    component: PosPage,
  },
  {
    path: '/',
    name: 'login',
    component: LoginForm,
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: Dashboard,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;