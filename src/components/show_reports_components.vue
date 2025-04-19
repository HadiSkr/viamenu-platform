<template>
    <div>
        <AppHeader />
    <div class="reports-container">
      <h2 class="reports-title">Reports</h2>
      <div class="reports-grid">
        <div 
          v-for="report in reports" 
          :key="report.id" 
          class="report-card"
          @click="handleReportClick(report)"
        >
          <div class="report-content">
            <span class="report-name">{{ report.enShowName }}</span>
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
        reports: []
      };
    },
    async created() {
      await this.fetchReports();
    },
    methods: {
      async fetchReports() {
        try {
          const token = localStorage.getItem('authToken');
          const response = await fetch(`${this.$BASE_API_URL}/api/reports`, {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Accept': 'application/json',
            },
          });
  
          if (!response.ok) {
            throw new Error('Failed to fetch reports');
          }
  
          const data = await response.json();
          this.reports = data.data;
        } catch (error) {
          console.error('Error fetching reports:', error);
          this.$toast.error('Failed to load reports. Please try again.');
        }
      },
      handleReportClick(report) {
        // Check if user has permission for this report
        // const userPermissions = JSON.parse(localStorage.getItem('userPermissions') || '[]');
        
        // if (!userPermissions.includes(report.permissionId)) {
        //   this.$toast.warning('You do not have permission to access this report');
        //   return;
        // }
        this.$router.push({ 
          name: "GenReportsComponent", 
          params: { listname: report.listName } 
        });
        // this.$router.push(`/genreports/${report.listName}`);
      }
    }
  };
  </script>
  
  <style scoped>
  .reports-container {
    padding: 20px;
    max-width: 1200px;
    margin: 0 auto;
  }
  
  .reports-title {
    text-align: center;
    margin-bottom: 30px;
    color: #333;
    font-size: 24px;
  }
  
  .reports-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
    padding: 10px;
  }
  
  .report-card {
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    cursor: pointer;
    height: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #e0e0e0;
  }
  
  .report-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
    border-color: #4a90e2;
  }
  
  .report-content {
    padding: 15px;
    text-align: center;
  }
  
  .report-name {
    font-size: 16px;
    font-weight: 500;
    color: #333;
  }
  
  /* Responsive adjustments */
  @media (max-width: 768px) {
    .reports-grid {
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    }
  }
  
  @media (max-width: 480px) {
    .reports-grid {
      grid-template-columns: 1fr;
    }
  }
  </style>