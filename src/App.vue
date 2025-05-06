<template>
  <div id="app">
    <router-view></router-view>
    <SystemFooter/>
  </div>
</template>

<script>
import SystemFooter from '@/components/footer_component.vue'
export default {
  components: {
    SystemFooter
  },
  name: 'App',
  data() {
    return {
      checkInterval: null,
      inactivityTimer: null
    }
  },
  methods: {
    checkAuth() {
      const token = localStorage.getItem('authToken');
      const expiry = localStorage.getItem('tokenExpiry');
      const isLoginPage = this.$route.path === '/login';
      
      if (!token && !isLoginPage) {
        this.$router.push('/login');
        return false;
      }
      
      if (token && expiry && Date.now() > parseInt(expiry)) {
        this.logout();
        return false;
      }
      
      return true;
    },
    
    logout() {
      localStorage.removeItem('authToken');
      localStorage.removeItem('tokenExpiry');
      if (this.$route.path !== '/login') {
        this.$router.push('/login?session_expired=1');
      }
    },
    
    resetInactivityTimer() {
      clearTimeout(this.inactivityTimer);
      this.inactivityTimer = setTimeout(() => {
        if (this.checkAuth()) {
          this.logout();
        }
      }, 60 * 60 * 1000); // 1 hour
    }
  },
  mounted() {
    this.checkAuth();
    this.checkInterval = setInterval(() => {
      this.checkAuth();
    }, 5 * 60 * 1000);
    
    this.resetInactivityTimer();
    window.addEventListener('mousemove', this.resetInactivityTimer);
    window.addEventListener('keypress', this.resetInactivityTimer);
  },
  beforeUnmount() {  
    clearInterval(this.checkInterval);
    clearTimeout(this.inactivityTimer);
    window.removeEventListener('mousemove', this.resetInactivityTimer);
    window.removeEventListener('keypress', this.resetInactivityTimer);
  }
}
</script>

<style>
body {
    font-family: Poppins;
    font-size: 18px;
    color: #FFFFFF !important;
    background-color: #303030 !important;
    margin: 0;
    min-height: 100vh;
    display: flex;
    flex-flow: column;
}
</style>
