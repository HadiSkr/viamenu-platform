<template>
    <div class="pos-page">
      <AppHeader>
        <template #icon>
        </template>  
      </AppHeader>
      <div class="grid-container">
        <div class="grid-item">
          <FcShop />
          <h3>Point Of Sale</h3>
        </div>
        <div class="grid-item">
          <FcDocument />
          <h3>Invoices</h3>
        </div>
        <div class="grid-item">
          <FcStatistics />
          <h3>Reports</h3>
        </div>
        <div class="grid-item">
          <FcGift />
          <h3>Gift Card</h3>
        </div>
        <div class="grid-item">
          <FcSalesPerformance />
          <h3>Promotion</h3>
        </div>
        <div class="grid-item">
          <FcClock />
          <h3>Shift</h3>
        </div>
        <div class="grid-item">
          <FcCustomerSupport />
          <h3>Customers</h3>
        </div>
        <div class="grid-item">
          <FcPackage />
          <h3>Products</h3>
        </div>
        <div class="grid-item">
          <FcManager />
          <h3>Users</h3>
        </div>
        <div class="grid-item">
          <FcSynchronize />
          <h3>Sync</h3>
        </div>
        <div class="grid-item">
          <FcMoneyTransfer />
          <h3>Payment Manage</h3>
        </div>
        <div class="grid-item">
          <FcCurrencyExchange />
          <h3>Close Cash</h3>
        </div>
        <div class="grid-item">
          <FcSettings />
          <h3>Setting</h3>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import AppHeader from './Header.vue';
  import { FcShop, FcDocument, FcStatistics, FcGift, FcSalesPerformance, FcClock, FcCustomerSupport, FcPackage, FcManager, FcSettings, FcSynchronize, FcMoneyTransfer, FcCurrencyExchange } from 'vue-icons-plus/fc';  
  
  export default {
    name: 'PosPage',
    components: {
      AppHeader,
      FcShop,
      FcDocument,
      FcStatistics,
      FcGift,
      FcSalesPerformance,
      FcClock,
      FcCustomerSupport,
      FcPackage,
      FcManager,
      FcSettings,
      FcSynchronize,
      FcMoneyTransfer,
      FcCurrencyExchange
    }
  };
  </script>
  
  <style scoped>
  .pos-page {
    padding: 20px;
    font-family: Arial, sans-serif;
  }
  
  h1 {
    color: #333;
    text-align: center;
  }
  
  .grid-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    padding: 6rem;
  }
  
  .grid-item {
    align-content: center;
    background-color: #444;
    padding: 15px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    color: white;
    text-align: center;
  }
  
  .grid-item i {
    font-size: 24px;
    margin-bottom: 10px;
  }
  
  .square {
    background-color: #fff;
    padding: 10px;
    margin-bottom: 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    text-align: center;
    cursor: pointer;
  }
  
  .square:hover {
    background-color: #f0f0f0;
  }
  </style>