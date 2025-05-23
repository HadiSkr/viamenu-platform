<template>
    <div class="class-1">
      <!-- Header -->
      <AppHeader title="Customers Management" />
  
      <!-- Add New Customer Button -->
      <button class="add-customer-btn" @click="navigateToAddCustomer">Add New Customer</button>
  
      <!-- Table Structure -->
      <table id="customerTable">
        <thead>
          <tr>
            <!-- <th>ID</th> -->
            <th>Name</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Registration Date</th>
            <th>Status</th>
            <th>Operations</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(customer, index) in customers" :key="index">
            <!-- <td>{{ customer.id }}</td> -->
            <td>{{ customer.name }}</td>
            <td>{{ customer.phone }}</td>
            <td>{{ customer.area + ' - ' +  customer.street + ' - ' + customer.build + ' - ' + customer.flat + ' - ' + customer.floor}}</td>
            <td>{{ formatDate(customer.registration_date) }}</td>
            <td :class="customer.isSuspend ? 'text-danger' : 'text-success'">
              {{ customer.isSuspend ? 'Suspended' : 'Active' }}
            </td>
            <td class="action-buttons">
              <button data-tooltip="Edit" @click="handleEdit(customer)">
                <img src="https://cdn-icons-png.flaticon.com/512/1159/1159633.png" alt="Edit">
              </button>
              <button 
                data-tooltip="Delete" 
                @click="handleDelete(customer)"
                class="delete-btn"
              >
                <img src="https://cdn-icons-png.flaticon.com/512/1214/1214428.png" alt="Delete">
              </button>
              <button 
                :data-tooltip="customer.isSuspend ? 'Activate' : 'Suspend'" 
                @click="handleToggleStatus(customer)"
                :class="customer.isSuspend ? 'activate-btn' : 'suspend-btn'"
              >

                <img 
                  :src="customer.isSuspend 
                    ? require('@/assets/activate_icon.png') 
                    : require('@/assets/suspend_icon.png')" 
                  :alt="customer.isSuspend ? 'Activate' : 'Suspend'"
                >
                {{ customer.isSuspend ? 'Activate' : 'Suspend' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        customers: [],
        currentDate: "",
        currentTime: "",
      };
    },
    mounted() {
      this.updateDateTime(); 
      setInterval(this.updateDateTime, 1000); 
      this.fetchCustomers(); 
    },
    methods: {
      updateDateTime() {
        const now = new Date();
        this.currentDate = now.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        });
        this.currentTime = now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });
      },
      async fetchCustomers() {
        try {
          this.$root.isLoading = true; 
          this.loading = true;
          const token = localStorage.getItem('authToken'); 
          const response = await fetch(`${this.$BASE_API_URL}/api/customers`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
          });
  
          if (!response.ok) {
            throw new Error('Failed to fetch customers');
          }
  
          const { data } = await response.json();
          this.customers = data;
        } catch (error) {
          console.error('Error fetching customers:', error);
          this.$toast.error('Failed to load customer data');
        }
        finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
      },
      formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        });
      },
      navigateToAddCustomer() {
        if (!this.$hasPermission('create customers')){
        this.$toast.error('Not Permitted');
        return;
    }
        this.$router.push({ name: "AddCustomerComponent" });
      },
      handleEdit(customer) {
          if (!this.$hasPermission('edit customers')){
        this.$toast.error('Not Permitted');
        return;
    }
        this.$router.push({ 
          name: "EditCustomerComponent", 
          params: { id: customer.id } 
        });
      },
      async handleDelete(customer) {
          if (!this.$hasPermission('delete customers')){
        this.$toast.error('Not Permitted');
        return;
    }
        if (!confirm(`Are you sure you want to delete ${customer.name}?`)) {
          return;
        }
        
        try {
          this.$root.isLoading = true; 
          this.loading = true;
          const token = localStorage.getItem('authToken');
          const response = await fetch(`${this.$BASE_API_URL}/api/customers/${customer.id}`, {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`,
            },
          });

          if (!response.ok) {
            throw new Error('Failed to delete customer');
          }

          this.customers = this.customers.filter(c => c.id !== customer.id);
          this.$toast.success('Customer deleted successfully');
        } catch (error) {
          console.error('Error deleting customer:', error);
          this.$toast.error('Failed to delete customer');
        }
        finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
      },
      async handleToggleStatus(customer) {
    try {
        if (!this.$hasPermission('suspend customers') && !this.$hasPermission('activate customers')){
        this.$toast.error('Not Permitted');
        return;
    }
      this.$root.isLoading = true; 
          this.loading = true;
        const token = localStorage.getItem('authToken');
        const endpoint = `/api/customers/set_suspend/${customer.id}`;
        const newStatus = !customer.isSuspend;  
        
        const response = await fetch(`${this.$BASE_API_URL}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({
                isSuspend: newStatus  
            })
        });

        if (!response.ok) {
            throw new Error('Failed to update customer status');
        }

        // Update local state only after successful API call
        customer.isSuspend = newStatus;
        this.$forceUpdate();
        
    } catch (error) {
        console.error('Error updating customer status:', error);
        this.$toast.error('Failed to update customer status');
    }
    finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
}
    },
  };
  </script>
  
  <style scoped>
  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
  }
  th, td {
    border: 1px solid #ddd;
    padding: 8px;
    text-align: left;
  }
  .add-customer-btn {
    float: right;
    margin-bottom: 10px;
    padding: 10px;
    background-color: #4caf50;
    color: white;
    border: none;
    cursor: pointer;
    width: max-content;
    border-radius: 5px;
    margin-top: 0.5rem;
  }

  /* Status colors */
  .text-success {
    color: #28a745;
  }
  .text-danger {
    color: #dc3545;
  }
  /* Button colors */
  .delete-btn img {
    filter: invert(20%) sepia(100%) saturate(500%) hue-rotate(300deg);
  }
  .suspend-btn {
    color: #dc3545;
  }
  .activate-btn {
    color: #28a745;
  }
  .action-buttons button[data-tooltip="Suspend"] img {

    filter: none; 
  }
  </style>