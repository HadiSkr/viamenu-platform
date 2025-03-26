<template>
  <div class="class-1">
    <!-- Header -->
    <div class="d-flex flex-column" id="home-profile">
      <div class="header_row d-flex flex-column flex-sm-row justify-content-center align-items-center justify-content-sm-between">
        <div>
          <img class="logo_icon" src="../assets/LOGO _ HOME.png" alt="">
        </div>
        <div>
          <h1 style="font-weight: bold;">Category</h1>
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

    <!-- Add New Category Button -->
    <button class="add-category-btn" @click="addNewCategory">Add New Category</button>

    <!-- Table Structure -->
    <table id="categoryTable">
      <thead>
        <tr>
          <th>Num.</th>
          <th>Name</th>
          <th>PrinterID</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(category) in categories" :key="category.id">
          <td>{{ category.id }}</td>
          <td>{{ getCategoryName(category) }}</td>
          <td>{{ category.parentId || 'N/A' }}</td>
          <td>{{ category.isSuspend ? 'Suspended' : 'Active' }}</td>
          <td class="action-buttons">
            <button data-tooltip="Menu" @click="handleMenu(category)">
              <img src="https://cdn-icons-png.flaticon.com/512/1828/1828859.png" alt="Menu">
            </button>
            <button data-tooltip="Update" @click="handleUpdate(category)">
              <img src="https://cdn-icons-png.flaticon.com/512/1159/1159633.png" alt="Update">
            </button>
            <button data-tooltip="Suspend" @click="handleSuspend(category)">
              <img src="https://cdn-icons-png.flaticon.com/512/1828/1828843.png" alt="Suspend">
            </button>
            <button data-tooltip="Delete" @click="handleDelete(category)">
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
      categories: [], 
      currentDate: "",
      currentTime: "",
      token: null,
    };
  },
  mounted() {
    this.token = localStorage.getItem('authToken'); 
    this.updateDateTime(); 
    setInterval(this.updateDateTime, 1000); 
    this.fetchCategories(); 
  },
  methods: {
    // Fetch categories from the API
    async fetchCategories() {
      try {
        const response = await axios.get(`${this.$BASE_API_URL}/api/categories`, {
          headers: {
            Authorization: `Bearer ${this.token}`,
          },
        });
        if (response.data.status) {
          this.categories = response.data.data; 
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    },
    getCategoryName(category) {
      if (category.languages && category.languages.length > 0) {
        return category.languages[0].name; 
      }
      return "N/A"; 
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
    addNewCategory() {
      this.$router.push({ name: "AddCatComponent" });

    },
    handleMenu(category) {
      this.$router.push({ name: "CatProductsComponent", params: { id: category.id} });
    },
    handleUpdate(category) {
      this.$router.push({ name: "EditCategoryComponent", params: { id: category.id} });
    },
    handleSuspend(category) {
      alert(`Suspend clicked for: ${this.getCategoryName(category)}`);
    },
    async handleDelete(category) {
  if (confirm(`Are you sure you want to delete ${this.getCategoryName(category)}?`)) {
    try {
      const response = await axios.delete(
        `${this.$BASE_API_URL}/api/categories/${category.id}`,
        {
          headers: {
            Authorization: `Bearer ${this.token}`,
          },
        }
      );

      // If the request was successful (HTTP 2xx), refresh data
      if (response.status >= 200 && response.status < 300) {
        this.fetchCategories();
        alert('Category deleted successfully!');
      } else {
        // If the backend sends an error message, display it
        alert('Failed to delete category: ' + (response.data?.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error deleting category:', error);
      // Show error from API response (if available) or generic message
      alert(error.response?.data?.message || 'Error deleting category. Please try again.');
    }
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
  th,
  td {
    border: 1px solid #ddd;
    padding: 8px;
    text-align: left;
  }
  .add-category-btn {
    float: right;
    margin-bottom: 10px;
    padding: 10px;
    background-color: #4caf50;
    color: white;
    border: none;
    cursor: pointer;
    width: max-content;
    border-radius: 5px;
    margin-top: .5rem;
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
  .action-buttons button[data-tooltip="Menu"] img {
    filter: invert(50%) sepia(100%) saturate(500%) hue-rotate(180deg); /* Blue */
  }
  .action-buttons button[data-tooltip="Update"] img {
    filter: invert(50%) sepia(100%) saturate(500%) hue-rotate(90deg); /* Green */
  }
  .action-buttons button[data-tooltip="Suspend"] img {
    filter: invert(50%) sepia(100%) saturate(500%) hue-rotate(45deg); /* Orange */
  }
  .action-buttons button[data-tooltip="Delete"] img {
    filter: invert(20%) sepia(100%) saturate(500%) hue-rotate(330deg); /* Red */
  }
  </style>