<template>
  <div class="class-1">
    <!-- Header -->
    <AppHeader />

    <!-- Permissions Section -->
    <div class="container mt-4">
      <div class="row">
        <div class="col-12">
          <h2>Permissions</h2>
          <!-- Branch Selection Dropdown -->
          <!-- <div class="mb-4">
            <label for="branchSelect">Select Branch:</label>
            <select id="branchSelect" v-model="selectedBranch" class="form-control">
              <option value="">Select a Branch</option>
              <option v-for="branch in branches" :key="branch.id" :value="branch.id">
                {{ branch.name || 'Unnamed Branch' }}
              </option>
            </select>
          </div> -->

          <div v-if="loading" class="text-center">Loading permissions...</div>
         <div v-else>
  <!-- Categories List -->
  <div v-for="(permissions, category) in groupedPermissions" :key="category" class="mb-4">
    <div class="category-header d-flex justify-content-between align-items-center p-3 rounded" @click.stop="toggleCategory(category)">
      <div class="d-flex align-items-center">
        <input
          type="checkbox"
          @click.stop
          :checked="areAllPermissionsSelected(category)"
          @change="toggleAllPermissions(category, $event)"
          class="mr-2"
        />
        <h5 class="mb-0">{{ category }}</h5>
      </div>
      <span>{{ isCategoryOpen(category) ? '▲' : '▼' }}</span>
    </div>
    <!-- Permissions List -->
    <div v-if="isCategoryOpen(category)" class="permissions-list mt-2">
      <div v-for="permission in permissions" :key="permission.id" class="permission-item p-2 border-bottom">
        <label class="d-flex align-items-center">
          <input
            type="checkbox"
            v-model="selectedPermissions"
            :value="permission.id"
            class="mr-2"
          />
          {{ permission.name }}
        </label>
      </div>
    </div>
  </div>
</div>

          <!-- Save Changes Button -->
          <div class="text-right mt-4">
            <button class="btn btn-primary" @click="saveChanges">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      groupedPermissions: {},
      selectedPermissions: [], 
      openCategories: [],
      loading: true,
      currentDate: '',
      currentTime: '',
      userId: null, 
      userPermissions: [], 
      branches: [],
      selectedBranch: '', 
    };
  },
  mounted() {
    this.updateDateTime();
    this.startDateTimeUpdate();
    this.fetchPermissions();
    this.userId = this.$route.params.id;

    const storedPermissions = localStorage.getItem('userPermissions');
    if (storedPermissions) {
      this.userPermissions = JSON.parse(storedPermissions);
    }
  },
  methods: {
      areAllPermissionsSelected(category) {
    const categoryPermissions = this.groupedPermissions[category] || [];
    return categoryPermissions.length > 0 && 
           categoryPermissions.every(permission => 
             this.selectedPermissions.includes(permission.id)
           );
  },

  toggleAllPermissions(category, event) {
    const categoryPermissions = this.groupedPermissions[category] || [];
    const permissionIds = categoryPermissions.map(p => p.id);
    
    if (event.target.checked) {
      permissionIds.forEach(id => {
        if (!this.selectedPermissions.includes(id)) {
          this.selectedPermissions.push(id);
        }
      });
    } else {
      this.selectedPermissions = this.selectedPermissions.filter(
        id => !permissionIds.includes(id)
      );
    }
  },
    async fetchPermissions() {
      try {
        this.$root.isLoading = true; 
          this.loading = true;
        const token = localStorage.getItem('authToken');
        const response = await fetch(`${this.$BASE_API_URL}/api/selection/permissions_grouped_by_cateogry`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch permissions');
        }

        const data = await response.json();
        this.groupedPermissions = data.data; // Store grouped permissions

        const permissionNameToIdMap = {};
        for (const category in this.groupedPermissions) {
          this.groupedPermissions[category].forEach((permission) => {
            permissionNameToIdMap[permission.name] = permission.id;
          });
        }

        this.selectedPermissions = this.userPermissions
          .map((permissionName) => permissionNameToIdMap[permissionName])
          .filter((id) => id !== undefined);
      } catch (error) {
        console.error('Error fetching permissions:', error);
        this.$toast.error('Failed to load permissions. Please try again.');
      } finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
    },
    toggleCategory(category) {
      if (this.isCategoryOpen(category)) {
        this.openCategories = this.openCategories.filter((cat) => cat !== category);
      } else {
        this.openCategories.push(category);
      }
    },
    isCategoryOpen(category) {
      return this.openCategories.includes(category);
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
    async saveChanges() {
      try {
        this.$root.isLoading = true; 
        this.loading = true;
        const token = localStorage.getItem('authToken');
        if (!token) {
          this.$toast.error('No token found. Please log in again.');
          return;
        }
        const permissionsPayload = {
          permissions: this.selectedPermissions,
        };

        const permissionsResponse = await fetch(`${this.$BASE_API_URL}/api/users/${this.userId}/permissions`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Accept': '*/*',
            'keep-alive': 'keep-alive',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(permissionsPayload),
        });

        if (!permissionsResponse.ok) {
          throw new Error('Failed to save permissions');
        }

        // Save selected branch
        if (this.selectedBranch) {
          const branchPayload = {
            appId: 1, // Hardcoded appId
            branchesId: [this.selectedBranch], // Send selected branch ID
          };

          const branchResponse = await fetch(`${this.$BASE_API_URL}/api/users/${this.userId}/branches`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(branchPayload),
          });

          if (!branchResponse.ok) {
            throw new Error('Failed to save branch');
          }
        }

        this.$toast.success('Changes saved successfully!');
        this.$router.push('/users');
      } catch (error) {
        console.error('Error saving changes:', error);
        this.$toast.error('Failed to save changes. Please try again.');
      }
      finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
    },
  },
};
</script>

<style scoped>
.category-header {
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.category-header:hover {
  background-color: #808183;
}

.permissions-list {
  padding: 10px;
}

.permission-item {
  transition: background-color 0.3s ease;
}

.permission-item:hover {
  background-color: #808183;
}

.txtfooter {
  margin-top: 2rem;
}
</style>