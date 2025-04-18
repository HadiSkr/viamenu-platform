<template>
  <div>
    <app-header v-if="isWaiterLogin" />
      <div class="login_container d-flex" id="login">
    <!-- Login Form (shown by default) -->
    <div v-if="!showBranchSelection" class="login_form d-flex flex-column justify-content-center align-items-center">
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

    <!-- Branch Selection (shown after login if multiple branches exist) -->
    <div v-else class="branch_selection d-flex flex-column justify-content-center align-items-center">
      <div class="login_logo">
        <img class="logo_icon" src="../assets/LOGO _ HOME.png" alt="">
      </div>

      <h2 class="mt-3 mb-4">Select Branch</h2>

      <div class="branch_options">
        <div 
          v-for="branch in branches" 
          :key="branch.id" 
          class="branch_option"
          @click="selectBranch(branch)"
        >
          <img src="../assets/branch.svg" alt="Branch" class="branch_icon">
          <span class="branch_name">{{ branch.name }}</span>
        </div>
      </div>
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
      showBranchSelection: false,
      branches: [],
      userData: null,
      isWaiterLogin: false
    };
  },
  created() {
    this.isWaiterLogin = this.$route.path === '/loginwaiter';
  },
  methods: {
    async handleLogin() {
      // Validate form inputs
      if (!this.form.username || !this.form.password) {
        this.$toast.warning('Please fill in all fields.');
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

        if (!loginResponse.ok) {
          throw new Error('Login failed. Please check your credentials.');
        }

        const loginData = await loginResponse.json();
        this.userData = loginData.data;

        // Store user data
        localStorage.setItem('userPermissions', JSON.stringify(this.userData.user.permissions));
        localStorage.setItem('authToken', this.userData.token);
        localStorage.setItem('lang', this.userData.user.langId);
        localStorage.setItem('userId', this.userData.user.id);
        localStorage.setItem('username', this.userData.user.name); 
        const appBranches = this.userData.user.apps['1']; 
        
        if (appBranches.length === 1) {
          // Single branch - store both ID and name then proceed
          await this.storeBranchDetails(appBranches[0]);
          this.redirectAfterLogin();
        } else {
          // Multiple branches - fetch their details
          await this.fetchBranchDetails(appBranches);
          this.showBranchSelection = true;
        }

      } catch (error) {
        console.error('Login Error:', error);
        this.$toast.error(error.message || 'An error occurred. Please try again.');
      }
    },

    async storeBranchDetails(branchId) {
      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch(`${BASE_API_URL}/api/branches/${branchId}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json',
          },
        });

        let branchName = `Branch ${branchId}`; // Default name
        
        if (response.ok) {
          const branchData = await response.json();
          branchName = branchData.data.name || branchName;
        }

        // Store branch details in localStorage
        localStorage.setItem('branchId', branchId);
        localStorage.setItem('branchName', branchName);

      } catch (error) {
        console.error('Error fetching branch details:', error);
        // Fallback - store just the ID and default name
        localStorage.setItem('branchId', branchId);
        localStorage.setItem('branchName', `Branch ${branchId}`);
      }
    },

    async fetchBranchDetails(branchIds) {
      try {
        const token = localStorage.getItem('authToken');
        const branches = [];

        // Fetch details for each branch
        for (const branchId of branchIds) {
          const response = await fetch(`${BASE_API_URL}/api/branches/${branchId}`, {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Accept': 'application/json',
            },
          });

          if (response.ok) {
            const branchData = await response.json();
            branches.push({
              id: branchData.data.id,
              name: branchData.data.name || `Branch ${branchData.data.id}`,
            });
          } else {
            console.error(`Failed to fetch branch ${branchId}:`, response.statusText);
            branches.push({
              id: branchId,
              name: `Branch ${branchId}`,
            });
          }
        }

        this.branches = branches;
      } catch (error) {
        console.error('Error fetching branches:', error);
        // Fallback - create basic branch objects with just IDs
        this.branches = branchIds.map(id => ({ id, name: `Branch ${id}` }));
      }
    },

    selectBranch(branch) {
      // Store selected branch details
      localStorage.setItem('branchId', branch.id);
      localStorage.setItem('branchName', branch.name);
      this.redirectAfterLogin();
    },

    redirectAfterLogin() {
      if (this.isWaiterLogin) {
        this.$router.push('/tables');
      } else {
        this.$router.push('/home');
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

.login_form, .branch_selection {
  background-color: #ffffff;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  background-color: #303030;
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

/* Branch Selection Styles */
.branch_options {
  width: 100%;
  margin-top: 1rem;
}

.branch_option {
  display: flex;
  align-items: center;
  padding: 1rem;
  margin-bottom: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.branch_option:hover {
  background-color: #f0f0f0;
  transform: translateY(-2px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.branch_icon {
  width: 30px;
  height: 30px;
  margin-right: 1rem;
}

.branch_name {
  font-size: 1rem;
  font-weight: 500;
}
</style>