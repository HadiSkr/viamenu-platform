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
  
      <!-- Branches Section -->
      <div class=" mt-4">
        <div class="row">
          <div class="col-12">
            <h2>Branches</h2>
            <div class="text-right mb-3">
              <button class="btn btn-primary" @click="createNewBranch">Create New Branch</button>
            </div>
            <div v-if="loading" class="text-center">Loading branches...</div>
            <div v-else>
              <!-- Branches Table -->
              <table class="table table-bordered">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="branch in branches" :key="branch.id">
                    <td>{{ branch.id }}</td>
                    <td>{{ branch.name }}</td>
                    <td>
                      <span :class="{'text-success': branch.isSuspend === 0, 'text-danger': branch.isSuspend === 1}">
                        {{ branch.isSuspend === 0 ? 'Active' : 'Suspended' }}
                      </span>
                    </td>
                    <td>
                      <button class="btn btn-sm btn-primary mr-2" @click="editBranch(branch)">
                        <i class="fas fa-edit"></i> Edit
                      </button>
                      <button class="btn btn-sm btn-danger" @click="deleteBranch(branch)">
                        <i class="fas fa-trash"></i> Delete
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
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
        branches: [], 
        loading: true, 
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
          this.branches = data.data; // Store branches data
        } catch (error) {
          console.error('Error fetching branches:', error);
          alert('Failed to load branches. Please try again.');
        } finally {
          this.loading = false; 
        }
      },
      createNewBranch() {
        alert('Navigate to the "Create New Branch" page or open a modal.');
      },
      editBranch(branch) {
        this.$router.push({ name: "EditBrancheComponent", params: { id: branch.id} });

      },
      async deleteBranch(branch) {
  if (confirm(`Are you sure you want to delete branch?`)) {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`${this.$BASE_API_URL}/api/branches/${branch.id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 204) {
        alert('Branch deleted successfully!');
        this.fetchBranches(); 
      } else {
        throw new Error('Failed to delete branch');
      }
    } catch (error) {
      console.error('Error deleting branch:', error);
      alert('Failed to delete branch. Please try again.');
    }
  }
},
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
    },
  };
  </script>
  
  <style scoped>
  .container {
    max-width: 800px;
    margin: 0 auto;
  }
  

  
  

  </style>