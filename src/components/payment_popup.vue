<template>
    <div>
      <!-- Modal is shown by default without needing a button -->
      <div 
        id="payment" 
        class="modal fade show"  
        tabindex="-1" 
        role="dialog" 
        aria-labelledby="payment" 
        aria-hidden="false"
        style="display: block;height: 111%;"
      >
        <div class="modal-dialog" role="document">
          <div class="modal-content">
            <div>
              <div class="modal-header">
                <span>PAY BILL</span>
              </div>
              <div class="modal-body1 d-flex flex-column justify-content-between">
                  <div class="totalvalue1 d-flex flex-row justify-content-between">
                    <span>Total</span>
                    <span id="totalvalue">{{ grandTotal }}</span>
                  </div>
                  <div class="buttons d-flex flex-row justify-content-between">
                    <div 
                      class="cash d-flex justify-content-center align-items-center"
                      :class="{ 'active-method': activeMethod === 'cash' }"
                      @click="setPaymentMethod('cash')"
                    > 
                      <span>Cash</span>
                    </div>
                    <div 
                      class="credit d-flex justify-content-center align-items-center"
                      :class="{ 'active-method': activeMethod === 'credit' }"
                      @click="setPaymentMethod('credit')"
                    > 
                      <span>Credit</span>
                    </div>
                  </div>
  
                  <div class="d-flex flex-row justify-content-between mt-4">
                    <span class="d-flex justify-content-center align-items-center">Cash</span>
                    <div class="input-wrapper">
                      <input 
                        id="cash-amount" 
                        v-model="cashAmount"
                        class="deletable d-flex justify-content-center align-items-center" 
                        type="text" 
                        placeholder="  "
                        @input="calculateBalance"
                        :disabled="activeMethod !== 'cash'"
                      />
                      <span class="clear-icon" @click="clearInput('cashAmount')">x</span>
                    </div>
                  </div>
  
                  <div class="d-flex flex-row justify-content-between mt-4">
                    <span class="d-flex justify-content-center align-items-center">Credit</span>
                    <div class="input-wrapper">
                      <input 
                        id="credit-amount" 
                        v-model="creditAmount"
                        class="deletable d-flex justify-content-center align-items-center" 
                        type="text" 
                        placeholder="  "
                        @input="calculateBalance"
                       
                      />
                      <span class="clear-icon" @click="clearInput('creditAmount')">x</span>
                    </div>
                  </div>
  
                  <div class="hrrow mt-4"></div>
  
                  <div class="d-flex flex-row justify-content-between mt-4">
  <span class="d-flex justify-content-center align-items-center">Account</span>
  <div class="infobox fieldOuter position-relative">
    <input 
      type="text" 
      autocomplete="off" 
      placeholder="Search by phone!!" 
      id="account-search"
      v-model="accountSearchQuery"
      @input="filterAccountCustomers"
      @focus="showAccountResults = true"
      @blur="handleAccountInputBlur"
      class="search-input"
    >
    <div class="dropdown-results" v-show="showAccountResults && accountSearchQuery">
      <div id="list-account-customers">
        <div 
          v-for="customer in filteredAccountCustomers" 
          :key="customer.id" 
          class="customer-item"
          @mousedown.prevent="selectAccountCustomer(customer)"
        >
          <span class="customer-phone">{{ customer.phone }}</span>
          <span class="customer-name">{{ customer.name }}</span>
        </div>
        <div v-if="filteredAccountCustomers.length === 0" class="no-results">
          No customers found
        </div>
        <div class="dropdown-footer">
          <div class="end-results">- End of results -</div>
        </div>
      </div>
    </div>
    <span class="clear-icon" @click="clearAccountSearch">x</span>
  </div>
</div>
<div v-if="selectedAccountCustomer" class="customer-balance-info p-2" :class="{ 'positive-balance': selectedAccountCustomer.balance > 0, 'negative-balance': selectedAccountCustomer.balance < 0 }">
  <div class="d-flex justify-content-between">
    <span>Customer: {{ selectedAccountCustomer.name }}</span>
    <span>Balance: {{ formatCurrency(selectedAccountCustomer.balance) }}</span>
  </div>
</div>
                  <div class="hrrow mt-2"></div>
  
                  <div class="d-flex flex-row justify-content-between mt-4">
                    <span class="d-flex justify-content-center align-items-center">Previous Pay</span>
                    <div class="input-wrapper">
                      <input 
                        id="previous_pay" 
                        v-model="previousPayment"
                        class="deletable d-flex justify-content-center align-items-center" 
                        type="text" 
                        placeholder="  "
                        @input="calculateBalance"
                      />
                      <span class="clear-icon" @click="clearInput('previousPayment')">x</span>
                    </div>
                  </div>
  
                  <div class="d-flex flex-row justify-content-between mt-4">
                    <span class="d-flex justify-content-center align-items-center">Paid Amount</span>
                    <input 
                      id="paid-amount" 
                      v-model="paidAmount"
                      class="deletable d-flex justify-content-center align-items-center" 
                      type="text" 
                      placeholder="  "
                      readonly
                    />
                  </div>
  
                  <div class="d-flex flex-row justify-content-between mt-4">
                    <span class="d-flex justify-content-center align-items-center">Balance</span>
                    <input 
                      id="balance" 
                      v-model="balance"
                      class="deletable d-flex justify-content-center align-items-center" 
                      type="text" 
                      placeholder="  "
                      readonly
                    />
                  </div>
  
                  <div class="buttons d-flex flex-row justify-content-between mt-4">
                    <div 
                      class="cancel d-flex justify-content-center align-items-center" 
                      @click="closeModal"
                    > 
                      <span>Cancel</span>
                    </div>
                    <div 
                      class="done d-flex justify-content-center align-items-center"
                      @click="processPayment"
                    > 
                      <span>Done</span>
                    </div>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Modal backdrop - shown by default -->
      <div class="modal-backdrop fade show"></div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'PaymentPopup',
    props: {
    grandTotal: {
      type: Number,
      required: true
    },
    orderId: {
    type: Number,
    required: true
  }
  },
  data() {
    return {
      activeMethod: 'cash',
      cashAmount: '',
      creditAmount: '',
      previousPayment: '',
      paidAmount: 0,
      balance: 0,
      accountSearchQuery: '',
      filteredAccountCustomers: [],
      showAccountResults: false,
      selectedAccountCustomer: null,
      customers: [], // This will be populated from API
      loadingCustomers: false
    }
  },
  watch: {
    selectedAccountCustomer() {
      this.applyCustomerBalance();
    },
    cashAmount() {
      this.calculateBalance();
    },
    creditAmount() {
      this.calculateBalance();
    },
    previousPayment() {
      this.calculateBalance();
    }
  },
  async mounted() {
    await this.fetchCustomers();
    this.filteredCustomers = [...this.customers];

  },
    methods: {
      async fetchCustomers() {
      this.loadingCustomers = true;
      try {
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

        const data = await response.json();
        this.customers = data.data;
      } catch (error) {
        console.error('Error fetching customers:', error);
      } finally {
        this.loadingCustomers = false;
      }
    },
    
    filterAccountCustomers() {
      if (!this.accountSearchQuery) {
        this.filteredAccountCustomers = [];
        return;
      }
      
      const query = this.accountSearchQuery.toLowerCase();
      this.filteredAccountCustomers = this.customers.filter(customer => 
        customer.phone.toLowerCase().includes(query) ||
        customer.name.toLowerCase().includes(query)
      );
    },
    
    selectAccountCustomer(customer) {
      this.selectedAccountCustomer = customer;
      this.showAccountResults = false;
      this.applyCustomerBalance();
    },
    
    clearAccountSearch() {
      this.accountSearchQuery = '';
      this.selectedAccountCustomer = null;
      this.filteredAccountCustomers = [];
      this.calculateBalance();
    },
    
    handleAccountInputBlur() {
      setTimeout(() => {
        this.showAccountResults = false;
      }, 200);
    },
    
    applyCustomerBalance() {
      if (!this.selectedAccountCustomer) {
        return;
      }
      
      const customerBalance = parseFloat(this.selectedAccountCustomer.balance) || 0;
      
      if (customerBalance >= this.grandTotal) {
        // Customer has enough balance to cover the total
        this.paidAmount = this.grandTotal;
        this.balance = 0;
        this.cashAmount = '';
        this.creditAmount = '';
      } else if (customerBalance > 0) {
        // Customer has some balance but not enough
        const remaining = this.grandTotal - customerBalance;
        this.paidAmount = customerBalance;
        
        // If there's already cash/credit entered, adjust accordingly
        const cash = parseFloat(this.cashAmount) || 0;
        const credit = parseFloat(this.creditAmount) || 0;
        
        if (cash > 0 || credit > 0) {
          // If user already entered payment, see if balance can cover the remaining
          const totalEntered = cash + credit;
          if (totalEntered >= remaining) {
            this.balance = 0;
          } else {
            this.balance = remaining - totalEntered;
          }
        } else {
          // Show the remaining amount to be paid
          this.balance = remaining;
        }
      } else {
        // Customer has no balance or negative balance
        this.calculateBalance();
      }
    },
    
    calculateBalance() {
      const cash = parseFloat(this.cashAmount) || 0;
      const credit = parseFloat(this.creditAmount) || 0;
      const previous = parseFloat(this.previousPayment) || 0;
      
      this.paidAmount = cash + credit;
      
      // If we have a customer with balance, factor that in
      const customerBalance = this.selectedAccountCustomer ? 
        (parseFloat(this.selectedAccountCustomer.balance) || 0) : 0;
      
      if (customerBalance > 0) {
        const balanceUsed = Math.min(customerBalance, this.grandTotal);
        const remainingAfterBalance = this.grandTotal - balanceUsed;
        this.balance = remainingAfterBalance - this.paidAmount - previous;
      } else {
        this.balance = -this.grandTotal + this.paidAmount + previous;
      }
    },
    
    formatCurrency(value) {
      return parseFloat(value).toFixed(2);
    },
      filterCustomers() {
      this.filteredCustomers = this.customers.filter(customer =>
        customer.toLowerCase().includes(this.accountInput.toLowerCase())
      );
      this.activeCustomerIndex = -1;
    },
    
    hideCustomerList() {
      setTimeout(() => {
        this.showCustomerList = false;
      }, 200);
    },
    
    moveDown() {
      if (this.activeCustomerIndex < this.filteredCustomers.length - 1) {
        this.activeCustomerIndex++;
      }
    },
    
    moveUp() {
      if (this.activeCustomerIndex > 0) {
        this.activeCustomerIndex--;
      }
    },
    
    selectCustomer(customer = null) {
      if (customer || this.activeCustomerIndex >= 0) {
        this.accountInput = customer || this.filteredCustomers[this.activeCustomerIndex];
        this.showCustomerList = false;
      }
    },
    
    // clearInput(field) {
    //   this[field] = '';
    //   if (field === 'accountInput') {
    //     this.filteredCustomers = [...this.customers];
    //   }
    //   this.calculateBalance();
    // },

      setPaymentMethod(method) {
        this.activeMethod = method;
        this.calculateBalance();
      },
      clearInput(field) {
        this[field] = '';
        this.calculateBalance();
      },
      // calculateBalance() {
      //   const cash = parseFloat(this.cashAmount) || 0;
      //   const credit = parseFloat(this.creditAmount) || 0;
      //   const previous = parseFloat(this.previousPayment) || 0;
        
      //   // this.paidAmount = this.activeMethod === 'cash' ? cash : credit;
      //   this.paidAmount = cash + credit;

      //   this.balance = -this.grandTotal + this.paidAmount + previous;
      // },
      async processPayment() {
  try {
    // Prepare payments array
    const payments = [];
    
    // Add balance payment if customer has balance and it's being used
    if (this.selectedAccountCustomer && this.selectedAccountCustomer.balance > 0) {
      const balanceUsed = Math.min(this.selectedAccountCustomer.balance, this.grandTotal);
      if (balanceUsed > 0) {
        payments.push({
          paymentType: "Balance",
          amount: balanceUsed
        });
      }
    }
    
    // Add cash payment if any
    const cashAmount = parseFloat(this.cashAmount) || 0;
    if (cashAmount > 0) {
      payments.push({
        paymentType: "Cash",
        amount: cashAmount
      });
    }
    
    // Add credit payment if any
    const creditAmount = parseFloat(this.creditAmount) || 0;
    if (creditAmount > 0) {
      payments.push({
        paymentType: "Credit Card",
        amount: creditAmount
      });
    }
    
    // Add previous payment if any
    const previousPayment = parseFloat(this.previousPayment) || 0;
    if (previousPayment > 0) {
      payments.push({
        paymentType: "Previous Payment",
        amount: previousPayment
      });
    }

    // Prepare the request payload
    const paymentData = {
      customerId: this.selectedAccountCustomer?.id || null,
      payments: payments
    };

    // Get auth token
    const token = localStorage.getItem('authToken');
    if (!token) {
      throw new Error('Authentication token not found');
    }

    // Make the API call
    const response = await fetch(`${this.$BASE_API_URL}/api/orders/pay/${this.orderId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(paymentData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Payment failed');
    }

    // Emit success event and close modal
    this.$emit('payment-success');
    this.closeModal();

  } catch (error) {
    console.error('Payment error:', error);
    // You can show an error message to the user here
    this.$emit('payment-error', error.message);
  }
},
      closeModal() {
        // Since we're not using Bootstrap's JS to show/hide, we need to manage state ourselves
        this.$emit('close');
      }
    },

  }
  </script>
<style>
.fieldOuter {
  position: relative;
  width: 60%;
}

.resaults {
  position: absolute;
  width: 100%;
  max-height: 200px;
  overflow-y: auto;
  background: white;
  border: 1px solid;
  z-index: 1000;
  margin-top: 5px;
}

.resaultrow {
  padding: 5px 10px;
  cursor: pointer;
}

.resaultrow:hover, .active-customer {
  background-color: #f5f5f5;
}

.clear-icon {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
}
.infobox {
  width: 60%;
  position: relative;
}
.modal{
  height: 111%;
}
.search-input {
  width: 100%;
  padding: 10px 15px;
  border: 1px solid;
  border-radius: 4px;
  font-size: 16px;
}

.clear-icon {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: #999;
}

/* Dropdown results styles */
.dropdown-results {
  position: absolute;
  width: 100%;
  max-height: 300px;
  overflow-y: auto;
  z-index: 1000;
  background: #2d3748;
  border: 1px solid #4a5568;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  margin-top: 5px;
  color: white;
}

.customer-item {
  padding: 12px 15px;
  cursor: pointer;
  display: flex;
  gap: 15px;
  border-bottom: 1px solid #4a5568;
  transition: background-color 0.2s;
}

.customer-item:hover {
  background-color: #4a5568;
}

.customer-phone {
  font-weight: bold;
  min-width: 120px;
  color: #ffffff;
}

.customer-name {
  flex-grow: 1;
  color: #e2e8f0;
}

.customer-area {
  color: #a0aec0;
  min-width: 80px;
  text-align: right;
}

.no-results {
  padding: 12px 15px;
  color: #a0aec0;
  text-align: center;
  font-style: italic;
}

.dropdown-footer {
  padding: 8px 15px;
  background-color: #4a5568;
  border-top: 1px solid #4a5568;
}

.end-results {
  color: #a0aec0;
  text-align: center;
  font-size: 0.9em;
}

/* .positive-balance {
  border-left: 4px solid #28a745;
}

.negative-balance {
  border-left: 4px solid #dc3545;
} */

/* Adjust other existing styles as needed */
.input-wrapper {
  position: relative;
  width: 60%;
}

.deletable {
  width: 100%;
  padding: 10px 15px;
  border: 1px solid;
  border-radius: 4px;
}
.search-input::placeholder {
  color: white;
  opacity: 1;
}

</style>