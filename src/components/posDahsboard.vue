<template>
  <div class="pos-page">
    <AppHeader title="POS">
      <template #icon>
        <FcShop />
      </template>  
    </AppHeader>
    <div class="top-section">
      <div class="left-section">
        <input type="text" placeholder="Enter Product code" />
        <button style="background:#472eca">Park</button>
        <button style="background:#7940cf">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="white">
            <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.1-.22 2.16-.61 3.11l1.46 1.46C19.68 14.9 20 13.49 20 12c0-4.42-3.58-8-8-8zm-6.35.35L4.93 5.76C5.32 4.81 6.16 4 7.17 3.5 8.18 3 9.34 3 10.35 3.5L8.93 4.93C8.54 4.54 8.03 4.35 7.5 4.35c-.53 0-1.04.19-1.45.6zM12 20v3l4-4-4-4v3c-3.31 0-6-2.69-6-6 0-1.1.22-2.16.61-3.11l-1.46-1.46C4.32 9.1 4 10.51 4 12c0 4.42 3.58 8 8 8zm6.35-.35l1.42-1.41c-.39.95-1.23 1.76-2.24 2.26-1.01.5-2.17.5-3.18 0l1.42-1.42c.39.39.9.58 1.42.58.53 0 1.04-.19 1.45-.6z"/>
          </svg> Sync
        </button>
        <button style="background:#a80043">Clear Payment</button>
      </div>
    </div>
    <div class="middle-section">
      <div class="grid-item">
        <table>
          <tr>
            <th>Payment</th>
            <th>Items#: 1</th>
          </tr>
          <tr>
            <td>Total</td>
            <td>$123.00</td>
          </tr>
          <tr>
            <td>Discount</td>
            <td>00.00</td>
          </tr>
          <tr>
            <td>Vat</td>
            <td>00.00</td>
          </tr>
          <tr>
            <td>G.T</td>
            <td>00.00</td>
          </tr>
        </table>
      </div>
      <div class="grid-item">
        <table>
          <tr>
            <td>Gift Card</td>
            <td>0</td>
          </tr>
          <tr>
            <td>Cash</td>
            <td>0</td>
          </tr>
          <tr>
            <td>Credit</td>
            <td>0</td>
          </tr>
          <tr>
            <td>Mobile</td>
            <td>0</td>
          </tr>
          <tr>
            <td>Account</td>
            <td>0</td>
          </tr>
          <tr>
            <td>Paid</td>
            <td>0</td>
          </tr>
          <tr>
            <td>Outstanding</td>
            <td>0</td>
          </tr>
        </table>
      </div>
        

  <!-- Card Amount Modal -->
  <div v-if="showCardModal" class="card-modal">
    <div class="card-modal-content">
      <h3>Please Enter Card Amount</h3>
      <input type="number" v-model="cardAmount" placeholder="Enter amount" />
      <div class="modal-buttons">
        <button @click="showCardModal = false">Cancel</button>
        <button @click="saveCardAmount">Save</button>
      </div>
    </div>
  </div>
  <div v-if="showCashModal" class="card-modal">
    <div class="card-modal-content">
      <h3>Please Enter Amount</h3>
      <input type="number" v-model="cashAmount" placeholder="Enter amount" />
      <div class="modal-buttons">
        <button @click="showCashModal = false">Cancel</button>
        <button @click="saveCashAmount">Save</button>
      </div>
    </div>
  </div>
      <div class="payment-methods">
  <h3>Payment Methods</h3>
  <div class="buttons-row bluebtns">
    <!-- Card Button -->
    <button @click="showCardModal = true">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="white">
        <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
      </svg>
      <span>Card</span>
    </button>

    <!-- Cash Button -->
    <button @click="showCashModal = true">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="white">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm1-13h-2v6h2V7zm0 8h-2v2h2v-2z"/>
      </svg>
      <span>Cash</span>
    </button>

    <!-- Mobile Button -->
    <button>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="white">
        <path d="M17 1H7c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2zm0 18H7V5h10v14z"/>
      </svg>
      <span>Mobile</span>
    </button>
  </div>
  <div class="buttons-row check_btns">
    <button @click="showKeypad = !showKeypad">
      <span>Set Quantity</span>
    </button>
    <button>
      <span>Get Customer</span>
    </button>
  </div>
  <div v-if="showKeypad" class="keypad-modal">
      <div class="keypad">
        <div class="display">{{ quantity }}</div>
        <button v-for="number in numbers" :key="number" @click="addNumber(number)">
          {{ number }}
        </button>
        <button @click="clearNumber">Clear</button>
        <button @click="confirmNumber">OK</button>
      </div>
    </div>
  <div class="buttons-row check_btns">
    <button>
      <span>Gift Card</span>
    </button>
    <button>
      <span>Check Price</span>
    </button>
  </div>
</div>
    </div>    
</div>
</template>

<script>
import AppHeader from './Header.vue';
import { FcShop } from 'vue-icons-plus/fc';

export default {
  name: 'PosPage',
  components: {
    AppHeader,
    FcShop
  },
  data() {
    return {
      showKeypad: false,
      showCardModal: false,
      showCashModal: false,
      numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 0],
      quantity: '',
      cardAmount: '',
      cashAmount: ''

    };
  },
  methods: {
    addNumber(number) {
      this.quantity += number;
    },
    clearNumber() {
      this.quantity = '';
    },
    confirmNumber() {
      this.showKeypad = false;
      console.log('Quantity set to:', this.quantity);
    },
    saveCardAmount() {
      this.showCardModal = false;
      console.log('Card amount entered:', this.cardAmount);
    },
    saveCashAmount() {
      this.showCashModal = false;
      console.log('Card amount entered:', this.cashAmount);
    }
  }
};
</script>
<style scoped>
.pos-page {
  padding: 20px;
  font-family: Arial, sans-serif;
}

.top-section {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  margin-top: 10px;
}

.left-section {
  display: flex;
  align-items: center;
}

.left-section input {
  margin-right: 10px;
  padding: 5px;
  background: #444;
  color: white;
}

.left-section button {
  margin-right: 10px;
  padding: 5px 10px;
  display: flex;
  align-items: center;
  color: white;
  padding: 0.4rem 2rem;
  border-radius: .5rem;
}

.right-section {
  display: flex;
  align-items: center;
}

.waiting-list {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.bluebtns {
  margin-bottom: 10px;
}

.middle-section {
  display: flex;
  flex-direction: column;
  align-items: flex-end; 
  margin-bottom: 20px;
}

.grid-item {
  background-color: #444;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: white;
  text-align: center;
  padding: 10px;
  border: 1px solid #ccc; 
  margin-bottom: 10px; 
  width: 300px; 
}

.grid-item table {
  width: 100%;
  border-collapse: collapse;
}

.grid-item th,
.grid-item td {
  padding: 10px; 
  border: 1px solid #ccc;
  text-align: left;
}

.payment-methods {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
}

.payment-methods h3 {
  margin-bottom: 10px;
  color: #fff;
}

.buttons-row {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.payment-methods button {
  background-color: #472eca;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 13px 32px;
  margin: 5px;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}

.payment-methods button svg {
  margin-bottom: 5px;
}

.check_btns button {
  background: #444;
  width: -webkit-fill-available;
}

.keypad-modal {
  position: fixed;
  bottom: 0;
  left: 0;
  height: auto;
  display: flex;
  justify-content: flex-start;
  align-items: flex-end;
}

.keypad {
  padding: 20px;
  border-radius: 10px 10px 0 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.keypad .display {
  grid-column: span 3;
  padding: 10px;
  background: #444;
  text-align: right;
  font-size: 18px;
  border-radius: 5px;
  color: #fff;
}

.keypad button {
  padding: 20px;
  font-size: 18px;
  border: none;
  background: #444;
  color: white;
  border-radius: 5px;
  cursor: pointer;
  border-radius: 40px;
}

.card-modal {
  position: absolute;
    top: 95%;
    right: 22rem;
}

.card-modal-content {
  background: #444;
    padding: 20px;
    border-radius: 10px;
    text-align: center;
    color: #fff;
    width: 15rem;
}

.card-modal-content h3 {
  margin-bottom: 20px;
}

.card-modal-content input {
  padding: 10px;
    margin-bottom: 20px;
    width: 90%;
    border: 1px solid #ccc;
    border-radius: 5px;
    background-color: #444;
    color: #fff;
}

.modal-buttons {
  display: flex;
  justify-content: space-between;
}

.modal-buttons button {
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  width: 6rem;
}

.modal-buttons button:first-child {
  background: #a80043;
  color: white;
}

.modal-buttons button:last-child {
  background: #472eca;
  color: white;
}
</style>