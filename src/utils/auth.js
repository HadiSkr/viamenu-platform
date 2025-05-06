export default {
    isAuthenticated() {
      const token = localStorage.getItem('authToken');
      const expiry = localStorage.getItem('tokenExpiry');
      return token && expiry && Date.now() < parseInt(expiry);
    },
  
    logout() {
      localStorage.removeItem('authToken');
      localStorage.removeItem('tokenExpiry');
      router.push('/login?session_expired=1');
    }
  };