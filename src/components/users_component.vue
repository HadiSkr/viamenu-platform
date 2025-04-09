<template>
  <div class="class-1">
    <!-- Header -->
    <div class="d-flex flex-column" id="home-profile">
      <div class="header_row d-flex flex-column flex-sm-row justify-content-center align-items-center justify-content-sm-between">
        <div>
          <!-- Home Logo with Router Link -->
          <router-link to="/home">
            <img class="logo_icon" src="../assets/LOGO _ HOME.png" alt="Home">
          </router-link>
        </div>
        <div>
          <h1 style="font-weight: bold;">User Management</h1>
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

    <!-- Action Buttons -->
    <div class="action-buttons-container">
      <button class="waiters-list-btn" @click="navigateToWaitersList">Waiters List</button>
      <button class="add-user-btn" @click="navigateToAddUser">Add New User</button>
    </div>

    <!-- Table Structure -->
    <table id="userTable">
      <thead>
        <tr>
          <th>Num.</th>
          <th>Login Name</th>
          <th>Branch</th>
          <th>Status</th>
          <th>Operations</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(user, index) in users" :key="index">
          <td>{{ user.userId}}</td>
          <td>{{ user.loginName }}</td>
          <td>{{ user.branch }}</td>
          <td>{{ user.status }}</td>
          <td class="action-buttons">
            <button data-tooltip="Update Permission" @click="handleUpdatePermission(user)">
              <img src="https://cdn-icons-png.flaticon.com/512/1159/1159633.png" alt="Update Permission">
            </button>
            <button data-tooltip="Update" @click="handleUpdate(user)">
              <img src="https://cdn-icons-png.flaticon.com/512/1159/1159633.png" alt="Update">
            </button>
            <button data-tooltip="Set as Default" @click="handleSetAsDefault(user)">
              <img src="https://cdn-icons-png.flaticon.com/512/1828/1828843.png" alt="Set as Default">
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
      users: [],
      currentDate: "",
      currentTime: "",
    };
  },
  mounted() {
    this.updateDateTime(); 
    setInterval(this.updateDateTime, 1000); 
    this.fetchUsers(); 
  },
  methods: {
    updateDateTime() {
      const now = new Date();
      this.currentDate = now.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
      // Format time as HH:MM AM/PM
      this.currentTime = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    },
    async fetchUsers() {
      try {
        const token = localStorage.getItem('authToken'); 
        const response = await fetch(`${this.$BASE_API_URL}/api/users`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const data = await response.json();
        this.users = data.data.map(user => ({
          loginName: user.name,
          branch: user.app ? user.app.name : 'N/A', 
          userId: user.id, 
          status: user.email_verified_at ? 'Active' : 'Inactive',
        }));
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    },
    navigateToWaitersList() {
      this.$router.push({ name: "WaitersComponent" });
    },
    navigateToAddUser() {
      this.$router.push({ name: "UserComponent" });
    },
    handleUpdatePermission(user) {
      this.$router.push({ name: "PermissionsComponent", params: { id: user.userId} });
    },
    handleUpdate(user) {
      this.$router.push({ name: "UpdateUsersComponent", params: { id: user.userId, appId: user.appId} });
    },
    handleSetAsDefault(user) {
      alert(`Set as Default clicked for: ${user.loginName}`);
    },
  },
};
</script>

<style scoped>
/* Additional styles for the table and buttons */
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
.action-buttons-container {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-bottom: 10px;
  margin-top: 0.5rem;
}
.add-user-btn, .waiters-list-btn {
  padding: 10px;
  color: white;
  border: none;
  cursor: pointer;
  width: max-content;
  border-radius: 5px;
}
.add-user-btn {
  background-color: #4caf50;
}
.waiters-list-btn {
  background-color: #2196F3;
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
  transform: scale(1.2); /* Slightly enlarge on hover */
  opacity: 0.8; /* Slightly fade on hover */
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
.action-buttons button[data-tooltip="Update Permission"] img {
  filter: invert(50%) sepia(100%) saturate(500%) hue-rotate(180deg); /* Blue */
}
.action-buttons button[data-tooltip="Update"] img {
  filter: invert(50%) sepia(100%) saturate(500%) hue-rotate(90deg); /* Green */
}
.action-buttons button[data-tooltip="Set as Default"] img {
  filter: invert(50%) sepia(100%) saturate(500%) hue-rotate(45deg); /* Orange */
}
</style>