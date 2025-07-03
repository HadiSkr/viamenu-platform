<template>
    <div class="customer-account-container">
      <!-- Header -->
      <AppHeader title="Customers Account Details" />
      
      <!-- Search and Filter Bar -->
      <div class="toolbar">
        <div class="search-box">
          <input 
            type="text" 
            v-model="searchQuery" 
            placeholder="Search customers..."
            @input="filterCustomers"
          >
          <i class="fas fa-search"></i>
        </div>
        <div class="filter-options">
          <select v-model="statusFilter" @change="filterCustomers">
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>
  
      <!-- Table Structure -->
      <div class="table-responsive">
        <table id="customerAccountTable">
          <thead>
            <tr>
              <!-- <th>ID</th> -->
              <th>Name</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Registration Date</th>
              <th>Status</th>
              <th>Balance</th>
              <th>Operations</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(customer, index) in filteredCustomers" :key="index">
              <!-- <td>{{ customer.id }}</td> -->
              <td>{{ customer.name }}</td>
              <td>{{ customer.phone }}</td>
              <td>{{ formatAddress(customer) }}</td>
              <td>{{ formatDate(customer.registration_date) }}</td>
              <td :class="customer.isSuspend ? 'status-suspended' : 'status-active'">
                <!-- <span class="status-indicator" :class="customer.isSuspend ? 'suspended' : 'active'"></span> -->
                {{ customer.isSuspend ? 'Suspended' : 'Active' }}
              </td>
              <td :class="getBalanceClass(customer.balance)">
                {{ customer.balance}}
              </td>
              <td class="action-buttons">
                <button 
                  class="btn-edit"
                  @click="handleEdit(customer)"
                  data-tooltip="Edit"
                >
                   <img src="@/assets/edit_icon.png" alt="Edit">
                </button>
                <button 
                  class="btn-invoice"
                  @click="handleCreateInvoice(customer)"
                  data-tooltip="Invoices"
                >
                   <img style="filter: invert(50%) sepia(100%) saturate(500%) hue-rotate(0deg);" src="@/assets/invoice.png" alt="Edit">
                </button>
                <button 
                  class="btn-payment"
                  @click="handleRecordPayment(customer)"
                  data-tooltip="Record Payment"
                >
                  <i style="filter: invert(50%) sepia(100%) saturate(500%) hue-rotate(180deg);" class="fas fa-hand-holding-usd"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
  
      <!-- Empty State -->
      <div v-if="filteredCustomers.length === 0" class="empty-state">
        <i class="fas fa-users-slash"></i>
        <p>No customers found matching your criteria</p>
      </div>
  
      <!-- Pagination -->
      <div v-if="filteredCustomers.length > 0" class="pagination">
        <button 
          @click="prevPage" 
          :disabled="currentPage === 1"
          class="page-nav"
        >
          <i class="fas fa-chevron-left"></i>
        </button>
        <span class="page-info">Page {{ currentPage }} of {{ totalPages }}</span>
        <button 
          @click="nextPage" 
          :disabled="currentPage === totalPages"
          class="page-nav"
        >
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        customers: [],
        filteredCustomers: [],
        searchQuery: '',
        statusFilter: 'all',
        currentPage: 1,
        itemsPerPage: 10,
        currentDate: "",
        currentTime: "",
      };
    },
    computed: {
      totalPages() {
        return Math.ceil(this.filteredCustomers.length / this.itemsPerPage);
      },
      paginatedCustomers() {
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const end = start + this.itemsPerPage;
        return this.filteredCustomers.slice(start, end);
      }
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
          this.filteredCustomers = [...data];
        } catch (error) {
          console.error('Error fetching customers:', error);
          this.$toast.error('Failed to load customer data');
        } finally {
          this.$root.isLoading = false;
        }
      },
      filterCustomers() {
        let filtered = this.customers.filter(customer => {
          const matchesSearch = customer.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                              customer.phone.includes(this.searchQuery) ||
                              customer.id.toString().includes(this.searchQuery);
          
          const matchesStatus = this.statusFilter === 'all' || 
                              (this.statusFilter === 'active' && !customer.isSuspend) ||
                              (this.statusFilter === 'suspended' && customer.isSuspend);
          
          return matchesSearch && matchesStatus;
        });
        
        this.filteredCustomers = filtered;
        this.currentPage = 1; // Reset to first page when filtering
      },
      formatDate(dateString) {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        });
      },
      formatAddress(customer) {
        if (!customer) return 'N/A';
        return [customer.area, customer.street, customer.build, customer.flat, customer.floor]
          .filter(part => part)
          .join(' - ');
      },
      formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: ''
        }).format(amount || 0);
      },
      getBalanceClass(balance) {
        return balance < 0 ? 'negative-balance' : 
               balance > 0 ? 'positive-balance' : 'zero-balance';
      },
      handleEdit(customer) {
        this.$router.push({ 
          name: "EditAccComponent", 
          params: { customerId: customer.id } 
        });
      },
      handleCreateInvoice(customer) {
        this.$router.push({ 
          name: "ShowInvoiceComponent", 
          params: { id: customer.id } 
        });
      },
      handleRecordPayment(customer) {
        console.log(customer.id);
        this.$router.push({ 
          name: "PaymentsComponent", 
          params: { customerId: customer.id },
          // query: { balance: customer.balance }
        });
      },
      viewTransactionHistory(customer) {
        this.$router.push({ 
          name: "TransactionHistory", 
          params: { customerId: customer.id }
        });
      },
      nextPage() {
        if (this.currentPage < this.totalPages) {
          this.currentPage++;
        }
      },
      prevPage() {
        if (this.currentPage > 1) {
          this.currentPage--;
        }
      }
    }
  };
  </script>
  
  <style scoped>
  .toolbar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
    gap: 15px;
    flex-wrap: wrap;
    margin-top: 1rem;
    margin: 15px;
  }
  
  .search-box {
    position: relative;
    flex-grow: 1;
    max-width: 400px;
  }
  
  .search-box input {
    width: 100%;
    padding: 10px 15px 10px 40px;
    border: 1px solid;
    border-radius: 6px;
    font-size: 14px;
  }
  
  .search-box i {
    position: absolute;
    left: 15px;
    top: 50%;
    transform: translateY(-50%);
    color: #6c757d;
  }
  
  .filter-options select {
    padding: 10px 15px;
    border: 1px solid;
    border-radius: 6px;
    background-color: white;
    font-size: 14px;
  }

  
  th, td {
    padding: 12px 15px;
    text-align: left;
    border-bottom: 1px solid #e9ecef;
  }
  
  .status-active {
    /* color: #28a745; */
    font-weight: 500;
  }
  
  .status-suspended {
    /* color: #dc3545; */
    font-weight: 500;
  }
  
  .status-indicator {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-right: 8px;
  }
  
  /* .status-indicator.active {
    background-color: #28a745;
  } */
  
  /* .status-indicator.suspended {
    background-color: #dc3545;
  }
   */
  .positive-balance {
    /* color: #28a745; */
    font-weight: 500;
  }
  
  .negative-balance {
    /* color: #dc3545; */
    font-weight: 500;
  }
  
  .zero-balance {
    color: #6c757d;
  }
  
  .action-buttons {
    display: flex;
    gap: 8px;
    border-bottom: hidden;
    border-right: hidden;
  }
  
  .action-buttons button {
    width: 36px;
    height: 36px;
    border: none;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    position: relative;
  }
  
  .action-buttons button:hover {
    transform: scale(1.1);
  }
  
  .action-buttons button:hover::after {
    content: attr(data-tooltip);
    position: absolute;
    bottom: -35px;
    left: 50%;
    transform: translateX(-50%);
    /* background-color: #343a40; */
    color: white;
    padding: 5px 10px;
    border-radius: 4px;
    font-size: 12px;
    white-space: nowrap;
    z-index: 10;
  }

  .btn-edit:hover {
transform: scale(1.2);
opacity: .8;
  } 
   .action-buttons button {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      border-radius: 4px;
      border: none;
      cursor: pointer;
      transition: all 0.2s ease;
      position: relative; /* Required for tooltip */
    }
    .action-buttons button:hover {
      transform: scale(1.05);
    }
    .action-buttons button:hover::after {
      content: attr(data-tooltip);
      position: absolute;
      bottom: -25px;
      left: 50%;
      transform: translateX(-50%);
      background-color: #333;
      color: #fff;
      padding: 5px;
      border-radius: 4px;
      font-size: 12px;
      white-space: nowrap;
    }
  .btn-invoice {
    /* background-color: rgba(108, 117, 125, 0.1); */
    color: #6c757d;
  }
  
  .btn-invoice:hover {
    /* background-color: rgba(108, 117, 125, 0.2); */
  }
  
  .btn-payment {
    /* background-color: rgba(40, 167, 69, 0.1); */
    color: #28a745;
  }
  
  /* .btn-payment:hover {
    background-color: rgba(40, 167, 69, 0.2);
  } */
  
  .btn-history {
    background-color: rgba(255, 193, 7, 0.1);
    color: #ffc107;
  }
  
  .btn-history:hover {
    background-color: rgba(255, 193, 7, 0.2);
  }
  
  .empty-state {
    text-align: center;
    padding: 40px;
    color: #6c757d;
  }
  
  .empty-state i {
    font-size: 48px;
    margin-bottom: 15px;
    opacity: 0.5;
  }
  
  .pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 20px;
    gap: 15px;
  }
  
  .page-nav {
    width: 36px;
    height: 36px;
    border: 1px solid #dee2e6;
    background: white;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
  }
  
  .page-nav:hover:not(:disabled) {
    background-color: #f8f9fa;
  }
  
  .page-nav:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  .page-info {
    font-size: 14px;
    color: #6c757d;
  }
  
  @media (max-width: 768px) {
    .toolbar {
      flex-direction: column;
    }
    
    .search-box {
      max-width: 100%;
      /* color: #fff; */
    }
    
    th, td {
      padding: 8px 10px;
      font-size: 14px;
    }
    
    .action-buttons {
      flex-wrap: wrap;
      gap: 5px;
    }
    
    .action-buttons button {
      width: 30px;
      height: 30px;
      font-size: 12px;
    }
  }
    
  .modal {
    z-index: 1050; 
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    opacity: 1 !important;
  }
  .modal * {
    pointer-events: auto;
  }
  .modal-dialog {
    pointer-events: auto;
    z-index: 1051; 
    max-width: 500px;
    width: 100%;
    
  }

  .add-table-btn {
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

  .searchbyphone {
    margin-bottom: 15px;
  }

  .infobox {
    position: relative;
    flex: 1;
  }

  .fieldOuter input {
    width: 100%;
    padding: 10px;
    border: 1px solid;
    border-radius: 4px;
    background-color: #f8f9fa;
  }

  .fieldOuter label {
    position: absolute;
    top: -10px;
    left: 10px;
    background-color: #f8f9fa;
    padding: 0 5px;
    font-size: 12px;
    color: #495057;
  }

  .icon1 {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin-left: 10px;
    background-color: #f8f9fa;
    border-radius: 4px;
    cursor: pointer;
  }

  .icon1 svg {
    width: 20px;
    height: 20px;
    fill: #495057;
  }

  .buttons {
    margin-top: 20px;
  }

  .cancel, .submit {
    padding: 10px 20px;
    border-radius: 4px;
    cursor: pointer;
    margin-left: 10px;
  }

  .cancel {
    background-color: #f8f9fa;
    color: #495057;
  }

  .submit {
    background-color: #4caf50;
    color: white;
  }
    .add-table-btn, .add-customer-btn {
      float: right;
      margin-right: 1rem;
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
    .action-buttons {
      display: flex;
      gap: 8px;
      position: relative; /* Required for tooltip positioning */
    }
    .action-buttons button {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      border-radius: 4px;
      border: none;
      cursor: pointer;
      transition: all 0.2s ease;
      position: relative; /* Required for tooltip */
    }
    .action-buttons button:hover {
      transform: scale(1.05);
    }
    .action-buttons button:hover::after {
      content: attr(data-tooltip);
      position: absolute;
      bottom: -25px;
      left: 50%;
      transform: translateX(-50%);
      background-color: #333;
      color: #fff;
      padding: 5px;
      border-radius: 4px;
      font-size: 12px;
      white-space: nowrap;
    }
    .action-buttons button img {
      width: 20px;
      height: 20px;
    }
    /* Status colors */
    .text-success {
      color: #28a745;
    }
    .text-danger {
      color: #dc3545;
    }
    .text-muted {
      color: #6c757d;
      font-style: italic;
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
  </style>