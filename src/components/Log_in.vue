<template>
    <div class="login_container d-flex" id="login">
      <div class="login_form d-flex flex-column justify-content-center align-items-center">
        <!-- Logo -->
        <div class="login_logo">
          <img class="logo_icon" src="../assets/LOGO _ HOME.png" alt="">
        </div>
  
        <!-- Login Title -->
        <div class="login_txt mt-2">
          <span>Login</span>
        </div>
  
        <!-- Username Input -->
        <div class="login_username d-flex flex-row mt-4">
          <input class="p-2" type="text" placeholder="Username" v-model="form.username" required>
          <div class="key_button p-2 ml-2">
            <img src="../assets/Vector.png" alt="">
          </div>
        </div>
  
        <!-- Password Input -->
        <div class="login_password d-flex flex-row mt-4">
          <input class="p-2" type="password" placeholder="Password" v-model="form.password" required>
          <div class="key_button p-2 ml-2">
            <img src="../assets/Vector.png" alt="">
          </div>
        </div>
  
        <!-- Login Button -->
        <div class="login_button d-flex flex-row mt-4">
          <button class="log_button mx-auto" @click="handleLogin">LOGIN</button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { BASE_API_URL } from '@/config'; 

  export default {
    data() {
      return {
        form: {
          username: '', 
          password: '', 
        },
      };
    },
    methods: {
      async handleLogin() {
  // Validate form inputs
  if (!this.form.username || !this.form.password) {
    alert('Please fill in all fields.');
    return;
  }

  const payload = {
    email: this.form.username,
    password: this.form.password,
  };

  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  const loginUrl = `${BASE_API_URL}/api/auth/login`;

  try {
    // Step 1: Login API call
    const loginResponse = await fetch(loginUrl, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(payload),
    });

    if (loginResponse.ok) {
      const loginData = await loginResponse.json();

      // Save token and permissions to local storage
      const token = loginData.data.token;
      const permissions = loginData.data.user.permissions;
      localStorage.setItem('userPermissions', JSON.stringify(permissions));
      localStorage.setItem('authToken', token);

      console.log('Login API Response:', loginData);

      // Step 2: Call the /api/languages endpoint
      const languagesUrl = `${BASE_API_URL}/api/languages`;
      const languagesResponse = await fetch(languagesUrl, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`, // Include the token for authorization
          'Accept': 'application/json',
        },
      });

      if (languagesResponse.ok) {
        const languagesData = await languagesResponse.json();
        console.log('Languages API Response:', languagesData);

        // Create an array to store all languages
        const languagesArray = languagesData.data.map((language) => ({
          id: language.id,
          shortName: language.shortName,
          fullName: language.fullName,
        }));

        // Save the array to local storage under a single key
        localStorage.setItem('languages', JSON.stringify(languagesArray));

        console.log('Languages saved to local storage as an array.');
      } else {
        console.error('Failed to fetch languages:', languagesResponse.statusText);
      }

      // Redirect to the home page
      this.$router.push('/home');
    } else {
      alert('Login failed. Please check your credentials.');
    }
  } catch (error) {
    console.error('API Error:', error);
    alert('An error occurred. Please try again.');
  }
}
    },
  };
</script>
  
  <style scoped>
  .login_container {
    font-family: 'Roboto', sans-serif;
    height: 100vh;
    background-color: #f8f9fa;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  .login_form {
    background-color: #ffffff;
    padding: 2rem;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    width: 100%;
    max-width: 400px;
  }
  
  .login_logo img {
    width: 100px;
    height: auto;
  }
  
  .login_txt span {
    font-size: 1.5rem;
    font-weight: 500;
    color: #333;
  }
  
  .login_username,
  .login_password {
    width: 100%;
  }
  
  .login_username input,
  .login_password input {
    width: 100%;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 5px;
    font-size: 1rem;
  }
  
  .key_button {
    background-color: #f8f9fa;
    border: 1px solid #ddd;
    border-radius: 5px;
    cursor: pointer;
  }
  
  .key_button img {
    width: 20px;
    height: auto;
  }
  
  .log_button {
    background-color: #298b61;
    color: #fff;
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 5px;
    font-size: 1rem;
    cursor: pointer;
    transition: background-color 0.3s ease;
  }
  
  .log_button:hover {
    background-color: #1f6f4a;
  }
  </style>