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
  
      <!-- Tax Form -->
      <div class="container mt-4">
        <div class="row">
          <div class="col-12">
            <h2>Add New Tax</h2>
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
                  If enabled, tax will be calculated on the net total (excluding other taxes).
                </small>
              </div>
            </div>
          </div>
              <!-- Buttons -->
              <div class="form-row">
                <div class="form-group col-12 d-flex justify-content-between">
                  <button type="button" class="btn btn-secondary" @click="cancelForm">Cancel</button>
                  <button type="submit" class="btn btn-primary">Save Tax</button>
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
        },
        currentDate: '',
        currentTime: '',
        productId: null, 
      };
    },
    mounted() {
      this.productId = this.$route.params.id; 
      this.updateDateTime();
      setInterval(this.updateDateTime, 1000);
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
      async handleSubmit() {
        const token = localStorage.getItem('authToken');
        const branchId = 1; // Hardcoded as per requirements
  
        try {
          // Step 1: Create the tax
          const taxResponse = await fetch(`${this.$BASE_API_URL}/api/taxes`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              branchId: branchId,
              percentage: parseFloat(this.form.percentage),
              nettotal: this.form.nettotal,
            }),
          });
  
          const taxData = await taxResponse.json();
  
          if (!taxResponse.ok) {
            throw new Error(taxData.message || 'Failed to create tax');
          }
  
          // Step 2: Assign tax to product
          const assignResponse = await fetch(`${this.$BASE_API_URL}/api/products/set_tax/${this.productId}`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              taxId: taxData.data.id,
              branchId: branchId
            }),
          });
  
          const assignData = await assignResponse.json();
  
          if (!assignResponse.ok) {
            throw new Error(assignData.message || 'Failed to assign tax to product');
          }
  
          alert('Tax created and assigned successfully!');
          this.$router.push({ name: 'TaxProductComponent', params: { id: this.productId } });
        } catch (error) {
          console.error('Error:', error);
          alert(`Error: ${error.message}`);
        }
      },
      cancelForm() {
        this.$router.go(-1); // Go back to previous page
      },
    },
  };
  </script>
  
  <style scoped>
  /* Reuse your existing form styles */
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
  </style>