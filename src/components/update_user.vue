<template>
    <div class="class-1">
      <!-- Header -->
      <div class="d-flex flex-column" id="home-profile">
        <div class="header_row d-flex flex-column flex-sm-row justify-content-center align-items-center justify-content-sm-between">
          <div class="">
            <img class="logo_icon" src="../assets/LOGO _ HOME.png" alt="">
          </div>
          <div class="d-flex flex-column">
            <div class="d-flex flex-row justify-content-center justify-content-sm-end">
              Username
            </div>
            <div class="d-flex flex-row justify-content-center justify-content-sm-end">
              Restaurant Name
            </div>
            <div class="d-flex flex-row justify-content-center justify-content-sm-end">
              <span>{{ currentDate }}</span>
              <span> | </span>
              <span>{{ currentTime }}</span>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Update User Form -->
      <div class="container mt-4">
        <div class="row">
          <div class="col-12">
            <h2>Update User Details</h2>
            <form @submit.prevent="handleUpdate">
              <!-- Name Input -->
              <div class="form-row">
                <div class="form-group col-md-12">
                  <label for="name">Name</label>
                  <input type="text" class="form-control" id="name" v-model="form.name" placeholder="Enter Full Name" required>
                </div>
              </div>
  
              <!-- Email Input -->
              <div class="form-row">
                <div class="form-group col-md-12">
                  <label for="email">Email</label>
                  <input type="email" class="form-control" id="email" v-model="form.email" placeholder="Enter Email Address" required>
                </div>
              </div>
  
              <!-- Password Input (Optional) -->
              <div class="form-row">
                <div class="form-group col-md-12">
                  <label for="password">New Password (Optional)</label>
                  <input type="password" class="form-control" id="password" v-model="form.password" placeholder="Enter New Password">
                </div>
              </div>
  
              <!-- Password Confirmation Input (Optional) -->
              <div class="form-row">
                <div class="form-group col-md-12">
                  <label for="password_confirmation">Confirm New Password</label>
                  <input type="password" class="form-control" id="password_confirmation" v-model="form.password_confirmation" placeholder="Confirm New Password">
                </div>
              </div>
  
              <!-- Buttons -->
              <div class="form-row">
                <div class="form-group col-12 d-flex justify-content-between">
                  <button type="button" class="btn btn-secondary" @click="clearForm">Cancel</button>
                  <button type="submit" class="btn btn-primary" >Update</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
  
      <!-- Footer -->
      <div class="home_body d-flex flex-column justify-content-between">
        <div class="txtfooter d-flex flex-row justify-content-center align-items-center">
          Powered By: UNiFi Middle East
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        form: {
          name: '',
          email: '',
          password: '',
          password_confirmation: '',
        },
        currentDate: '',
        currentTime: '',
        userId: null, 
        appId: null,
        token:null,
      };
    },
    mounted() {
        this.token = localStorage.getItem('authToken');
        this.appId = this.$route.params.appId
      this.updateDateTime();
      this.startDateTimeUpdate();
      this.fetchUserData(); 
    },
    methods: {
      updateDateTime() {
        const now = new Date();
        this.currentDate = now.toLocaleDateString('en-GB', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        });
        this.currentTime = now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        });
      },
      startDateTimeUpdate() {
        setInterval(() => {
          this.updateDateTime();
        }, 1000);
      },
      async fetchUserData() {
        try {
          this.userId = this.$route.params.id; 
  
          const response = await fetch(`${this.$BASE_API_URL}/api/users/${this.userId}`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${this.token}`,
            },
          });
  
          if (!response.ok) {
            throw new Error('Failed to fetch user data');
          }
  
          const data = await response.json();
          this.form.name = data.data.name;
          this.form.email = data.data.email;
        } catch (error) {
          console.error('Error fetching user data:', error);
          alert('Failed to fetch user details. Please try again.');
        }
      },
      async handleUpdate() {
        if (this.form.password && this.form.password !== this.form.password_confirmation) {
          alert('Passwords do not match.');
          return;
        }
  
        // Prepare payload
        const payload = {
          name: this.form.name,
          email: this.form.email,
          appId: this.appId
        };
  
        if (this.form.password) {
          payload.password = this.form.password;
          payload.password_confirmation = this.form.password_confirmation;
        }
  
        try {
  
          const response = await fetch(`${this.$BASE_API_URL}/api/users/${this.userId}`, {
            method: 'PUT', // Use PUT or PATCH depending on your API
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${this.token}`,
            },
            body: JSON.stringify(payload),
          });
  
          const data = await response.json();
  
          if (response.ok) {
            alert('User updated successfully!');
            this.$router.push('/users'); 
          } else {
            alert('Update failed: ' + (data.message || 'Unknown error'));
          }
        } catch (error) {
          console.error('Error:', error);
          alert('An error occurred. Please try again.');
        }
      },
      clearForm() {
        this.form = {
          name: '',
          email: '',
          password: '',
          password_confirmation: '',
        };
      },
    },
  };
  </script>
  
  <style scoped>
  /* Add your custom styles here */
  .class-1 {
    font-family: 'Poppins', sans-serif;
  }
  
  .logo_icon {
    width: 100px;
    height: auto;
  }
  
  .container {
    max-width: 800px;
    margin: 0 auto;
  }
  
  .form-control {
    border-radius: 5px;
    border: 1px solid #ddd;
    padding: 0.5rem;
  }
  
  .btn {
    padding: 0.5rem 1rem;
    border-radius: 5px;
    cursor: pointer;
  }
  
  .btn-primary {
    background-color: #007bff;
    border: none;
    color: white;
  }
  
  .btn-secondary {
    background-color: #6c757d;
    border: none;
    color: white;
  }
  
  .txtfooter {
    margin-top: 2rem;
  }
  
  .btn-primary {
    background-color: #4caf50;
  }
  </style>