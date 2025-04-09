<template>
    <div class="class-1">
      <!-- Header -->
      <div class="d-flex flex-column" id="home-profile">
        <div class="header_row d-flex flex-column flex-sm-row justify-content-center align-items-center justify-content-sm-between">
          <div>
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
  
      <!-- Edit Tax Form -->
      <div class="container mt-4">
        <div class="row">
          <div class="col-12">
            <h2>Edit Tax</h2>
            <form @submit.prevent="handleSubmit">
              <!-- Percentage Input -->
              <div class="form-row">
                <div class="form-group col-md-12">
                  <label for="percentage">Tax Percentage (%)</label>
                  <input 
                    type="number" 
                    class="form-control" 
                    id="percentage" 
                    v-model="form.percentage" 
                    placeholder="e.g., 15" 
                    min="0"
                    max="100"
                    step="0.01"
                    required
                  >
                </div>
              </div>
  
              <!-- Net Total Toggle -->
              <div class="form-row">
                <div class="form-group col-md-12">
                  <div class="form-check">
                    <input 
                      type="checkbox" 
                      class="form-check-input" 
                      id="nettotal" 
                      v-model="form.nettotal"
                    >
                    <label class="form-check-label" for="nettotal">
                      Apply to Net Total?
                    </label>
                    <small class="text-muted d-block">
                      If enabled, tax will be calculated on the net total.
                    </small>
                  </div>
                </div>
              </div>
  
              <!-- Buttons -->
              <div class="form-row">
                <div class="form-group col-12 d-flex justify-content-between">
                  <button type="button" class="btn btn-secondary" @click="cancelForm">Cancel</button>
                  <button type="submit" class="btn btn-primary">Update Tax</button>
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
          percentage: '',
          nettotal: false,
        },
        currentDate: '',
        currentTime: '',
        taxId: null,
      };
    },
    mounted() {
      this.taxId = this.$route.params.id;
      this.updateDateTime();
      setInterval(this.updateDateTime, 1000);
      this.fetchTax();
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
      async fetchTax() {
        const token = localStorage.getItem('authToken');
        try {
          const response = await fetch(`${this.$BASE_API_URL}/api/taxes/${this.taxId}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          const data = await response.json();
          if (response.ok) {
            this.form.percentage = data.data.percentage;
            this.form.nettotal = Boolean(data.data.nettotal); // Ensure boolean
          } else {
            throw new Error(data.message || 'Failed to fetch tax');
          }
        } catch (error) {
          console.error('Error:', error);
          alert(`Error: ${error.message}`);
        }
      },
      async handleSubmit() {
        const token = localStorage.getItem('authToken');
        const branchId = 1; // Hardcoded as per requirements
  
        try {
          const response = await fetch(`${this.$BASE_API_URL}/api/taxes/${this.taxId}`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              branchId: branchId,
              percentage: parseFloat(this.form.percentage),
              nettotal: this.form.nettotal, // Boolean
            }),
          });
  
          const data = await response.json();
          if (response.ok) {
            alert('Tax updated successfully!');
            this.$router.push({ name: 'TaxProductComponent', params: { id: this.$route.query.productId } });
          } else {
            throw new Error(data.message || 'Failed to update tax');
          }
        } catch (error) {
          console.error('Error:', error);
          alert(`Error: ${error.message}`);
        }
      },
      cancelForm() {
        this.$router.go(-1);
      },
    },
  };
  </script>
  
  <style scoped>
  /* Reuse existing styles from AddTaxComponent */
  .form-control {
    margin-bottom: 15px;
  }
  .btn {
    padding: 8px 20px;
  }
  .btn-primary {
    background-color: #4CAF50;
    border-color: #4CAF50;
  }
  .btn-secondary {
    background-color: #6c757d;
    border-color: #6c757d;
  }
  .form-check-input {
    margin-top: 0.3rem;
  }
  </style>