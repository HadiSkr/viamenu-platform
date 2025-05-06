<template>
  <div class="class-1">
    <AppHeader title="Category" />
    <button class="add-category-btn" @click="addNewCategory">Add New Category</button>

    <table id="categoryTable">
      <thead>
        <tr>
          <th>Num.</th>
          <th v-for="lang in languages" :key="lang.id">Name in {{ lang.fullName }}</th>
          <th>PrinterID</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <!-- Parent rows - key is on the actual tr element -->
        <tr v-for="category in filteredTopLevelCategories" 
            :key="'parent-' + category.id"
            :class="{ 'parent-row': hasChildren(category.id) }">
          <td>
            <span v-if="hasChildren(category.id)" 
                  @click="toggleChildren(category.id)"
                  class="toggle-children">
              {{ expandedCategories.includes(category.id) ? '▼' : '▶' }}
            </span>
            {{ category.id }}
          </td>
          <td v-for="lang in languages" :key="lang.id">
            {{ getCategoryNameForLanguage(category, lang.id) }}
          </td>
          <td>{{ category.parentId || 'N/A' }}</td>
          <td>{{ category.isSuspend ? 'Suspended' : 'Active' }}</td>
          <td class="action-buttons">
            <button data-tooltip="Menu" @click="handleMenu(category)" v-if="category.isGroup != 1">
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

          <!-- Child rows - rendered conditionally inside parent row -->
          <template v-if="expandedCategories.includes(category.id)">
            <tr v-for="child in getChildren(category.id)" 
                :key="'child-' + child.id" 
                class="child-row">
              <td>{{ child.id }}</td>
              <td v-for="lang in languages" :key="lang.id">
                {{ getCategoryNameForLanguage(child, lang.id) }}
              </td>
              <td>{{ child.parentId || 'N/A' }}</td>
              <td>{{ child.isSuspend ? 'Suspended' : 'Active' }}</td>
              <td class="action-buttons">
                <button data-tooltip="Menu" @click="handleMenu(child)" v-if="child.isGroup != 1">
                  <img src="https://cdn-icons-png.flaticon.com/512/1828/1828859.png" alt="Menu">
                </button>
                <button data-tooltip="Update" @click="handleUpdate(child)">
                  <img src="https://cdn-icons-png.flaticon.com/512/1159/1159633.png" alt="Update">
                </button>
                <button data-tooltip="Suspend" @click="handleSuspend(child)">
                  <img src="https://cdn-icons-png.flaticon.com/512/1828/1828843.png" alt="Suspend">
                </button>
                <button data-tooltip="Delete" @click="handleDelete(child)">
                  <img src="https://cdn-icons-png.flaticon.com/512/1214/1214428.png" alt="Delete">
                </button>
              </td>
            </tr>
          </template>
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
      languages: [],
      currentDate: "",
      currentTime: "",
      token: null,
      expandedCategories: [],
    };
  },
  computed: {
    topLevelCategories() {
      return this.categories.filter(category => !category.parentId);
    },
    filteredTopLevelCategories() {
      return this.topLevelCategories.filter(category => 
        !category.parentId || !this.hasParent(category.parentId)
      );
    }
  },
  methods: {
    hasChildren(categoryId) {
      return this.categories.some(cat => cat.parentId === categoryId);
    },
    hasParent(parentId) {
      return this.categories.some(cat => cat.id === parentId);
    },
    getChildren(parentId) {
      return this.categories.filter(cat => cat.parentId === parentId);
    },
    toggleChildren(categoryId) {
      const index = this.expandedCategories.indexOf(categoryId);
      if (index === -1) {
        this.expandedCategories.push(categoryId);
      } else {
        this.expandedCategories.splice(index, 1);
      }
    },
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
    getCategoryNameForLanguage(category, langId) {
      if (category.languages && category.languages.length > 0) {
        const langName = category.languages.find(l => l.langId === langId);
        return langName ? langName.name : 'N/A';
      }
      return "N/A"; 
    },
    getCategoryName(category) {
      return this.getCategoryNameForLanguage(category, this.languages[0]?.id) || 'N/A';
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
      const categoryName = this.getCategoryName(category);
      try {
        const productsResponse = await axios.get(
          `${this.$BASE_API_URL}/api/products?catId=${category.id}`,
          {
            headers: {
              Authorization: `Bearer ${this.token}`,
            },
          }
        );
        if (productsResponse.data.data && productsResponse.data.data.length > 0) {
          this.$toast.error(`Cannot delete ${categoryName} because it contains products.`);
          return;
        }
      } catch (error) {
        console.error('Error checking category products:', error);
        this.$toast.error('Error checking category products. Please try again.');
        return;
      }

      if (confirm(`Are you sure you want to delete ${categoryName}?`)) {
        try {
          const response = await axios.delete(
            `${this.$BASE_API_URL}/api/categories/${category.id}`,
            {
              headers: {
                Authorization: `Bearer ${this.token}`,
              },
            }
          );
          
          this.fetchCategories();
          
          if (response.status >= 200 && response.status < 300) {
            this.$toast.success('Category deleted successfully!');
          }
        } catch (error) {
          console.error('Error deleting category:', error);
          this.$toast.error(error.response?.data?.message || 'Error deleting category. Please try again.');
        }
      }
    }
  },
  mounted() {
    this.token = localStorage.getItem('authToken'); 
    this.updateDateTime(); 
    setInterval(this.updateDateTime, 1000); 
    this.fetchCategories();
    const storedLanguages = localStorage.getItem('languages');
    if (storedLanguages) {
      try {
        this.languages = JSON.parse(storedLanguages);
      } catch (e) {
        console.error('Error parsing languages from localStorage:', e);
      }
    }
  }
};
</script>

<style scoped>
/* Your existing styles remain unchanged */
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
.action-buttons button[data-tooltip="Menu"] img {
  filter: invert(50%) sepia(100%) saturate(500%) hue-rotate(180deg);
}
.action-buttons button[data-tooltip="Update"] img {
  filter: invert(50%) sepia(100%) saturate(500%) hue-rotate(90deg);
}
.action-buttons button[data-tooltip="Suspend"] img {
  filter: invert(50%) sepia(100%) saturate(500%) hue-rotate(45deg);
}
.action-buttons button[data-tooltip="Delete"] img {
  filter: invert(20%) sepia(100%) saturate(500%) hue-rotate(330deg);
}
/* .parent-row {
  background-color: #f5f5f5;
  font-weight: bold;
} */
/* .child-row {
  background-color: #f9f9f9;
} */
.toggle-children {
  cursor: pointer;
  display: inline-block;
  width: 20px;
  text-align: center;
  margin-right: 5px;
}
.child-row td:first-child {
  padding-left: 30px;
}
.parent-row:hover, .child-row:hover {
  /* background-color: #e9e9e9; */
}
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