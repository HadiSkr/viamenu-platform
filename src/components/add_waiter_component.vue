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
  
      <!-- Registration Form -->
      <div class="container mt-4">
        <div class="row">
          <div class="col-12">
            <h2>Waiter Details</h2>
            <form @submit.prevent="handleRegister">
              <!-- Name Input -->
              <div class="form-row">
                <div class="form-group col-md-12">
                  <label for="name">Name</label>
                  <input type="text" class="form-control" id="name" v-model="form.name" placeholder="Enter Waiter Name" required>
                </div>
              </div>
  
              <!-- Branch Selection -->
              <div class="form-row">
                <div class="form-group col-md-12">
                  <label for="branch">Branch</label>
                  <select class="form-control" id="branch" v-model="form.branchId" required>
                    <option value="" disabled selected>Select Branch</option>
                    <option v-for="branch in branches" :key="branch.id" :value="branch.id">
                      {{ branch.name || 'Unnamed Branch' }} ({{ branch.ERP_CustomerName }})
                    </option>
                  </select>
                </div>
              </div>
  
              <!-- Status Toggle -->
              <div class="form-row">
                <div class="form-group col-md-12">
                  <div class="form-check">
                    <input type="checkbox" class="form-check-input" id="isSuspend" v-model="form.isSuspend">
                    <label class="form-check-label" for="isSuspend">Suspend this waiter</label>
                  </div>
                </div>
              </div>
  
              <!-- Buttons -->
              <div class="form-row">
                <div class="form-group col-12 d-flex justify-content-between">
                  <button type="button" class="btn btn-secondary" @click="clearForm">Cancel</button>
                  <button type="submit" class="btn btn-primary">Register Waiter</button>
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
          branchId: '',
          isSuspend: false,
        },
        branches: [],
        currentDate: '',
        currentTime: '',
      };
    },
    mounted() {
      this.updateDateTime();
      this.startDateTimeUpdate();
      this.fetchBranches();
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
      async fetchBranches() {
        try {
          const token = localStorage.getItem('authToken'); 
          const response = await fetch(`${this.$BASE_API_URL}/api/branches`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
          });
  
          if (!response.ok) {
            throw new Error('Failed to fetch branches');
          }
  
          const data = await response.json();
          this.branches = data.data;
        } catch (error) {
          console.error('Error fetching branches:', error);
          alert('Failed to load branch data');
        }
      },
      async handleRegister() {
        try {
          const token = localStorage.getItem('authToken'); 
  
          const response = await fetch(`${this.$BASE_API_URL}/api/waiters`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(this.form),
          });
  
          const data = await response.json();
  
          if (response.ok) {
            alert('Waiter created successfully!');
            this.$router.push('/waiters'); 
          } else {
            alert('Registration failed: ' + (data.message || 'Unknown error'));
          }
        } catch (error) {
          console.error('Error:', error);
          alert('An error occurred. Please try again.');
        }
      },
      clearForm() {
        this.form = {
          name: '',
          branchId: '',
          isSuspend: false,
        };
      },
    },
  };
  </script>
  
  <style scoped>
  /* Add your custom styles here */
  .form-control {
    margin-bottom: 15px;
  }
  .form-check {
    margin-top: 10px;
  }
  .btn {
    padding: 8px 20px;
  }
  </style>