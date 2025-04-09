<template>
    <div class="tax-management">
      <!-- Header -->
      <div class="d-flex flex-column" id="home-profile">
        <div class="header_row d-flex flex-column flex-sm-row justify-content-center align-items-center justify-content-sm-between">
          <div>
            <img class="logo_icon" src="../assets/LOGO _ HOME.png" alt="">
          </div>
          <div>
            <h1 style="font-weight: bold;">Taxes</h1>
          </div>
          <div class="d-flex flex-column">
            <div class="d-flex flex-row justify-content-center justify-content-sm-end">Username</div>
            <div class="d-flex flex-row justify-content-center justify-content-sm-end">Restaurant Name</div>
            <div class="d-flex flex-row justify-content-center justify-content-sm-end">
              <span>{{ currentDate }}</span>
              <span> | </span>
              <span>{{ currentTime }}</span>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Add New Tax Button -->
      <button class="add-tax-btn" @click="addNewTax">Add New Tax</button>
  
      <!-- Table Structure -->
      <table id="taxTable">
        <thead>
          <tr>
            <th>ID</th>
            <th>Percentage (%)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="tax in taxes" :key="tax.id">
            <td>{{ tax.id }}</td>
            <td>{{ tax.percentage }}</td>
            <td class="action-buttons">
              <button data-tooltip="Edit" @click="handleEdit(tax)">
                <img src="https://cdn-icons-png.flaticon.com/512/1159/1159633.png" alt="Edit">
              </button>
              <button data-tooltip="Delete" @click="handleDelete(tax)">
                <img src="https://cdn-icons-png.flaticon.com/512/1214/1214428.png" alt="Delete">
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  
  export default {
    data() {
      return {
        taxes: [],
        currentDate: "",
        currentTime: "",
        token: null,
        productId: null,
      };
    },
    mounted() {
      this.productId = this.$route.params.id;
      this.token = localStorage.getItem('authToken');
      this.updateDateTime();
      setInterval(this.updateDateTime, 1000);
      this.fetchTaxes();
    },
    methods: {
      async fetchTaxes() {
        try {
          const response = await axios.get(
            `${this.$BASE_API_URL}/api/products/taxes/${this.productId}`,
            {
              headers: {
                Authorization: `Bearer ${this.token}`,
              },
            }
          );
  
          if (response.data.status) {
            this.taxes = response.data.data;
          }
        } catch (error) {
          console.error("Error fetching taxes:", error);
          alert("Failed to load taxes. Please try again.");
        }
      },
  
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
  
      addNewTax() {
        this.$router.push({ name: 'AddTaxProductComponent', params: { id: this.productId } });
      },
  
      handleEdit(tax) {
        // Redirect to an edit form (implement as needed)
        alert(`Edit tax ID: ${tax.id}, Percentage: ${tax.percentage}%`);
        // Example: this.$router.push({ name: "EditTaxComponent", params: { id: tax.id } });
      },
  
      async handleDelete(tax) {
        if (confirm(`Delete tax ${tax.id} (${tax.percentage}%)?`)) {
          try {
            const response = await axios.delete(
              `${this.$BASE_API_URL}/api/taxes/${tax.id}`,
              {
                headers: {
                  Authorization: `Bearer ${this.token}`,
                },
              }
            );
  
            if (response.data.error) {
            alert("Failed to delete tax: " + (response.data.message || "Unknown error"));
            } else {
                this.fetchTaxes(); 
                alert("Tax deleted successfully!");
            }
          } catch (error) {
            console.error("Error deleting tax:", error);
            alert(error.response?.data?.message || "Deletion failed. Please try again.");
          }
        }
      },
    },
  };
  </script>
  
  <style scoped>
  .tax-management {
    padding: 20px;
  }
  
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
  
  .add-tax-btn {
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
  
  .action-buttons button {
    background: none;
    border: none;
    cursor: pointer;
    margin: 0 5px;
    position: relative;
    transition: transform 0.2s ease, opacity 0.2s ease;
  }
  
  .action-buttons button:hover {
    transform: scale(1.2);
    opacity: 0.8;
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
  
  /* Icon Colors */
  .action-buttons button[data-tooltip="Edit"] img {
    filter: invert(50%) sepia(100%) saturate(500%) hue-rotate(90deg); /* Green */
  }
  
  .action-buttons button[data-tooltip="Delete"] img {
    filter: invert(20%) sepia(100%) saturate(500%) hue-rotate(330deg); /* Red */
  }
  </style>