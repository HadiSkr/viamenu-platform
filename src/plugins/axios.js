axios.interceptors.request.use(config => {
    if (!auth.isAuthenticated()) {
      auth.logout();
      return Promise.reject(new Error('Session expired'));
    }
    return config;
  });