<template>
  <div class="login-page">
    <div class="login-container">
      <form @submit.prevent="handleLogin">
        <!-- Email or Username Field -->
        <div class="form-group">
          <label for="email">Email address or user name</label>
          <input
            type="text"
            id="email"
            v-model="email"
            placeholder="Enter your email or username"
            required
          />
        </div>

        <!-- Password Field -->
        <div class="form-group">
          <label for="password">Password</label>
          <div class="password-input">
            <input
              :type="showPassword ? 'text' : 'password'"
              id="password"
              v-model="password"
              placeholder="Enter your password"
              required
            />
            <button type="button" @click="togglePasswordVisibility">
              {{ showPassword ? 'Hide' : 'Show' }}
            </button>
          </div>
        </div>

        <!-- Remember Me Checkbox -->
        <div class="form-group remember-me">
          <input type="checkbox" id="rememberMe" v-model="rememberMe" />
          <label for="rememberMe">Remember me</label>
        </div>

        <!-- Select Machine Dropdown -->
        <div class="form-group">
          <label for="machine">Select Machine</label>
          <select id="machine" v-model="selectedMachine">
            <option value="machine1">Machine 1</option>
            <option value="machine2">Machine 2</option>
            <option value="machine3">Machine 3</option>
          </select>
        </div>

        <!-- Login Button -->
        <button type="submit" class="login-button">Log in</button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginForm',
  data() {
    return {
      email: "",
      password: "",
      rememberMe: false,
      selectedMachine: "machine1",
      showPassword: false,
    };
  },
  methods: {
    handleLogin() {
      console.log("Email/Username:", this.email);
      console.log("Password:", this.password);
      console.log("Remember Me:", this.rememberMe);
      console.log("Selected Machine:", this.selectedMachine);
    },
    togglePasswordVisibility() {
      this.showPassword = !this.showPassword;
    },
  },
};
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: url('@/assets/Login_back.png') no-repeat center center;
  background-size: cover;
}

.login-container {
  width: 45%;
  padding: 20px;
  border-radius: 8px;
  color: #fff;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
  color: #fff;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: #fff;
}

.form-group input[type="text"],
.form-group input[type="password"],
.form-group select {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
  border: 1px solid #555;
  border-radius: 4px;
  background-color: #444 !important;
  color: #fff;
}

.password-input {
  display: flex;
  align-items: center;
}

.password-input input {
  flex: 1;
  margin-right: 10px;
}

.password-input button {
  padding: 8px 12px;
  background-color: #555;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  color: #fff;
}

.password-input button:hover {
  background-color: #472eca;
}

.remember-me {
  display: flex;
  align-items: center;
}

.remember-me input {
  margin-right: 10px;
}

.login-button {
  width: 100%;
  padding: 10px;
  background-color: #472eca;
  color: white;
  border: none;
  border-radius: 18px;
  cursor: pointer;
  font-size: 16px;
}

.login-button:hover {
  background-color: #472eca;
}
</style>