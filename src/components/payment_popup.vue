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
        style="display: block;"
      >
        <div class="modal-dialog" role="document">
          <div class="modal-content">
            <div>
              <div class="modal-header">
                <span>PAY BILL</span>
              </div>
              <div class="modal-body1 d-flex flex-column justify-content-between">
                <div>
                  <div class="totalvalue1 d-flex flex-row justify-content-between">
                    <span>Total</span>
                    <span id="totalvalue">{{ totalAmount }}</span>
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
                        :disabled="activeMethod !== 'credit'"
                      />
                      <span class="clear-icon" @click="clearInput('creditAmount')">x</span>
                    </div>
                  </div>
  
                  <div class="hrrow mt-4"></div>
  
                  <div class="d-flex flex-row justify-content-between mt-4">
                    <span class="d-flex justify-content-center align-items-center">Account</span>
                    <div class="input-wrapper">
                      <input 
                        id="account" 
                        v-model="account"
                        class="deletable d-flex justify-content-center align-items-center" 
                        type="text" 
                        placeholder="  "
                      />
                      <span class="clear-icon" @click="clearInput('account')">x</span>
                    </div>
                  </div>
  
                  <div class="hrrow mt-4"></div>
  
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
      </div>
      
      <!-- Modal backdrop - shown by default -->
      <div class="modal-backdrop fade show"></div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'PaymentPopup',
    props: {
      totalAmount: {
        type: Number,
        default: 312
      }
    },
    data() {
      return {
        activeMethod: 'cash',
        cashAmount: '',
        creditAmount: '',
        account: '',
        previousPayment: '',
        paidAmount: 0,
        balance: 0
      }
    },
    methods: {
      setPaymentMethod(method) {
        this.activeMethod = method;
        this.calculateBalance();
      },
      clearInput(field) {
        this[field] = '';
        this.calculateBalance();
      },
      calculateBalance() {
        // Convert inputs to numbers
        const cash = parseFloat(this.cashAmount) || 0;
        const credit = parseFloat(this.creditAmount) || 0;
        const previous = parseFloat(this.previousPayment) || 0;
        
        // Calculate paid amount based on active method
        this.paidAmount = this.activeMethod === 'cash' ? cash : credit;
        
        // Calculate balance
        this.balance = this.totalAmount - this.paidAmount - previous;
      },
      processPayment() {
        const paymentData = {
          method: this.activeMethod,
          amount: this.paidAmount,
          account: this.account,
          previousPayment: parseFloat(this.previousPayment) || 0,
          balance: this.balance,
          total: this.totalAmount
        };
        
        this.$emit('payment-processed', paymentData);
        this.closeModal();
      },
      closeModal() {
        // Since we're not using Bootstrap's JS to show/hide, we need to manage state ourselves
        this.$emit('close');
      }
    }
  }
  </script>
