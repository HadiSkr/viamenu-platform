<template>
  <div class="body">
    <div class="register-container" id="register">
      <div>
        <img class="logo_icon" src="../assets/LOGO _ HOME.png" alt="">
      </div>

      <h1 class="register-title">CREATE AN ACCOUNT</h1>

      <form class="register-form" @submit.prevent="handleSubmit">
        <div class="form-group">
          <input type="text" id="name" v-model="form.name" placeholder="Full Name" required>
        </div>

        <div class="form-group">
          <input type="email" id="email" v-model="form.email" placeholder="Email Address" required>
        </div>

        <div class="form-group">
          <input type="password" id="password" v-model="form.password" placeholder="Password" required>
        </div>

        <div class="form-group">
          <input type="password" id="confirmPassword" v-model="form.confirmPassword" placeholder="Confirm Password" required>
        </div>

        <div class="register-buttons">
          <button type="button" class="btn cancel-btn" @click="handleCancel" style="color: #fff;background-color: #c43f3f;">CANCEL</button>
          <button type="submit" class="btn submit-btn">SIGN UP</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      form: {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
      },
    };
  },
  methods: {
    async handleSubmit() {
      // Validate password confirmation
      if (this.form.password !== this.form.confirmPassword) {
        alert('Passwords do not match!');
        return;
      }

      // Prepare the request payload
      const payload = {
        name: this.form.name,
        email: this.form.email,
        password: this.form.password,
        password_confirmation: this.form.confirmPassword,
        appId: 1, // Replace with the correct appId value
      };

      try {
        // Send the POST request to the API
        const response = await axios.post('http://viamenu1.via-app.ca/api/users', payload);

        // Handle the response
        if (response.status === 200 || response.status === 201) {
          alert('Registration successful!');
          console.log('API Response:', response.data);
          // Optionally, reset the form after successful submission
          this.handleCancel();
        } else {
          alert('Registration failed. Please try again.');
        }
      } catch (error) {
        // Handle errors
        console.error('API Error:', error);
        alert('An error occurred. Please try again.');
      }
    },
    handleCancel() {
      // Reset the form
      this.form = {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
      };
    },
  },
};
</script>

<style scoped>
.body {
  font-family: 'Poppins', sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  background: url('../assets/1.png');
}

.register-container {
  background-color: #555454;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
  width: 300px;
  text-align: center;
}

.logo_icon {
  width: 100px;
  height: auto;
  margin-bottom: 20px;
}

.register-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #fff;
}

.form-group {
  margin-bottom: 15px;
  text-align: left;
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 14px;
  color: #333;
  background-color: #f8f9fa;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 5px rgba(0, 123, 255, 0.5);
}

.register-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.cancel-btn {
  background-color: #f8f9fa;
  color: #333;
  border: 1px solid #ddd;
}

.cancel-btn:hover {
  background-color: #e9ecef;
}

.submit-btn {
  background-color: #298b61;
  color: #fff;
}

.submit-btn:hover {
  background-color: #1f6f4a;
}
</style>