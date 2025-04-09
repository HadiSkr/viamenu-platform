<template>
  <div>
    <!-- Modal Component -->
    <div id="restaurantCustomerModal" class="modal fade" tabindex="-1" role="dialog" 
         aria-labelledby="restaurantCustomerModal" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">RESTAURANT CUSTOMER</h5>
            <button type="button" class="close text-white" data-dismiss="modal" aria-label="Close" @click="closeModal">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div class="modal-body">
            <!-- Table Number Field -->
            <div class="form-group row align-items-center mb-4">
              <label for="tableNumber" class="col-sm-4 col-form-label">Table Number</label>
              <div class="col-sm-8 input-group">
                <input type="text" class="form-control" id="tableNumber" 
                       v-model="form.tableNumber" ref="tableNumberInput">
                <div class="input-group-append">
                  <button class="btn btn-outline-secondary" type="button" 
                          @click="openNumericKeypad('tableNumber')">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" 
                         class="bi bi-keyboard" viewBox="0 0 16 16">
                      <path d="M14 5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h12zM2 6v5h12V6H2z"/>
                      <path d="M13 7.25a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-.5zm-3 0a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-.5zm-3 0a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-.5zm-3 0a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-.5z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            
            <!-- Number of Customers Field -->
            <div class="form-group row align-items-center mb-4">
              <label for="customerCount" class="col-sm-4 col-form-label">No. of Customers</label>
              <div class="col-sm-8 input-group">
                <input type="text" class="form-control" id="customerCount" 
                       v-model="form.customerCount" ref="customerCountInput">
                <div class="input-group-append">
                  <button class="btn btn-outline-secondary" type="button" 
                          @click="openNumericKeypad('customerCount')">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" 
                         class="bi bi-keyboard" viewBox="0 0 16 16">
                      <path d="M14 5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h12zM2 6v5h12V6H2z"/>
                      <path d="M13 7.25a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-.5zm-3 0a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-.5zm-3 0a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-.5zm-3 0a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-.5z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeModal">Cancel</button>
            <button type="button" class="btn btn-primary" @click="submitForm">Submit</button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Numeric Keypad Component -->
    <NumericKeypad ref="numericKeypad" @input="handleKeypadInput" @close="closeKeypad" />
  </div>
</template>

<script>
import NumericKeypad from './NumericKeypad.vue';
import $ from 'jquery';

export default {
  name: 'RestaurantCustomerModal',
  components: {
    NumericKeypad
  },
  data() {
    return {
      form: {
        tableNumber: "",
        customerCount: ""
      },
      currentInput: null
    };
  },
  mounted() {
    // Initialize modal with jQuery
    $('#restaurantCustomerModal').modal({
      backdrop: 'static',
      keyboard: false,
      show: true
    });
    
    // Handle close event
    $('#restaurantCustomerModal').on('hidden.bs.modal', () => {
      this.$emit('close');
    });
  },
  beforeUnmount() {
    // Clean up
    $('#restaurantCustomerModal').off('hidden.bs.modal');
    $('#restaurantCustomerModal').modal('hide');
  },
  methods: {
    show() {
      $('#restaurantCustomerModal').modal('show');
    },
    resetForm() {
      this.form = {
        tableNumber: "",
        customerCount: ""
      };
    },
    openNumericKeypad(fieldName) {
      this.currentInput = fieldName;
      this.$refs.numericKeypad.inputValue = this.form[fieldName];
      this.$refs.numericKeypad.show();
    },
    handleKeypadInput(value) {
      if (this.currentInput) {
        this.form[this.currentInput] = value;
      }
    },
    closeKeypad() {
      this.$refs.numericKeypad.hide();
    },
    closeModal() {
      $('#restaurantCustomerModal').modal('hide');
    },
    submitForm() {
      this.$emit('submit', this.form);
      this.closeModal();
    }
  }
};
</script>

