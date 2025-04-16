<template>
  <div id="app">
    <router-view></router-view>
  </div>
</template>

<script>

export default {
  name: 'App',
  mounted() {
    const token = localStorage.getItem('authToken');
    const isLoginPage = this.$route.path === '/login';
    
    if (!token && !isLoginPage) {
      this.$router.push('/login');
    }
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
