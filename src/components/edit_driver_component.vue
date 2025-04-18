<template>
    <div>
      <AppHeader />
      <div id="driver-edit">
        <div class="modal-dialog" role="document">
          <div class="modal-content">
            <div style="padding: 20px; margin: 25px; background-color: rgba(82, 65, 76, 1); border-radius: 5px; height: 100%;">
              <div class="modal-header">
                <h5 class="modal-title">EDIT DRIVER</h5>
              </div>
              <div class="modal-body1 d-flex flex-column justify-content-between">
                <form @submit.prevent="handleUpdate">
                  <div>
                    <div class="searchbyphone d-flex flex-row">
                      <div class="infobox fieldOuter">
                        <input
                          type="text"
                          autocomplete="off"
                          placeholder="Driver Name"
                          id="editName"
                          v-model="form.name"
                          ref="nameInput"
                        >
                        <label for="editName">Driver Name</label>
                      </div>
                      <span
                        class="icon1 icon2"
                        @click="openKeypad('nameInput')"
                      >
                        <svg version="1.1" width="47" height="47" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
                            viewBox="0 0 512 512" style="enable-background:new 0 0 512 512;" xml:space="preserve">
                        </svg>
                      </span>
                    </div>
                    <div class="searchbyphone d-flex flex-row">
                      <div class="infobox fieldOuter">
                        <input
                          type="text"
                          autocomplete="off"
                          placeholder="Car Number"
                          id="editCarNumber"
                          v-model="form.carNumber"
                          ref="carNumberInput"
                        >
                        <label for="editCarNumber">Car Number</label>
                      </div>
                      <span
                        class="icon1 icon2"
                        @click="opennumberpad"
                      >
                        <svg version="1.1" width="47" height="47" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
                            viewBox="0 0 512 512" style="enable-background:new 0 0 512 512;" xml:space="preserve">
                        </svg>
                      </span>
                      
                      <NumericKeypad
                        ref="numericKeypad"
                        :target-input="$refs.carNumberInput"
                        @update:value="updateCarNumber"
                        @cancel="closeKeypad"
                      />
                    </div>
                    <div class="searchbyphone d-flex flex-row">
                      <div class="infobox fieldOuter">
                        <select
                          id="editIsSuspend"
                          v-model="form.isSuspend"
                          class="form-select"
                        >
                          <option :value="false">Active</option>
                          <option :value="true">Suspended</option>
                        </select>
                        <label for="editIsSuspend">Status</label>
                      </div>
                    </div>
                  </div>
                  <div class="buttons d-flex flex-row justify-content-end">
                    <div class="cancle" @click="cancelEdit">
                      <span>cancel</span>
                    </div>
                    <div class="submit" @click="handleUpdate()">
                      <span>update</span>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Keypad ref="keypad" />
    </div>
  </template>
  
  <script>
  import NumericKeypad from './NumericKeypad.vue';
  import Keypad from './keypad_popup_component.vue';
  import { Modal } from 'bootstrap';
  
  export default {
    components: {
      Keypad,
      NumericKeypad
    },
   
    data() {
      return {
        form: {
          branchId: localStorage.getItem('branchId') || 1,
          name: '',
          carNumber: '',
          isSuspend: false
        },
        keypadModal: null,
        numberModal: null,
        driverId: null

      };
    },
    mounted() {
    this.driverId =  this.$route.params.id
      this.fetchDriverData();
      this.$nextTick(() => {
        const numericModalElement = this.$refs.numericKeypad?.$el;
        if (numericModalElement) {
          this.numberModal = new Modal(numericModalElement);
        }
      });
      this.$nextTick(() => {
        const modalElement = this.$refs.keypad.$el;
        this.keypadModal = new Modal(modalElement);
      });
    },
    methods: {
      async fetchDriverData() {
        try {
          const token = localStorage.getItem('authToken');
          const response = await fetch(`${this.$BASE_API_URL}/api/drivers/${this.driverId}`, {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          });
  
          if (!response.ok) {
            throw new Error('Failed to fetch driver data');
          }
  
          const data = await response.json();
          console.log(data.data);
          this.form = {
            branchId: data.data.branchId,
            name: data.data.name,
            carNumber: data.data.carNumber,
            isSuspend: data.data.isSuspend
          };
        } catch (error) {
          console.error('Error fetching driver:', error);
          this.$toast.error('Failed to load driver data');
          this.$router.push('/drivers');
        }
      },
      closeKeypad() {
        if (this.keypadModal) {
          this.keypadModal.hide();
        }
        if (this.numberModal) {
          this.numberModal.hide();
        }
        this.removeBackdrop();
      },
      updateCarNumber(value) {
        this.form.carNumber = value;
        this.closeKeypad();
      },
      removeBackdrop() {
        const backdrops = document.querySelectorAll('.modal-backdrop');
        backdrops.forEach(backdrop => backdrop.remove());
        document.body.classList.remove('modal-open');
        document.body.style.paddingRight = '';
      },
      openKeypad(inputRef) {
        this.$refs.keypad.setTargetInput(this.$refs[inputRef]);
        this.keypadModal.show();
      },
      opennumberpad() {
        this.$refs.numericKeypad.inputValue = this.form.carNumber;
        this.numberModal.show();
      },
      cancelEdit() {
        this.$router.push('/drivers');
      },
      async handleUpdate() {
        try {
          const token = localStorage.getItem('authToken');
          const response = await fetch(`${this.$BASE_API_URL}/api/drivers/${this.driverId}`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(this.form)
          });
  
          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to update driver');
          }
  
          this.$toast.success('Driver updated successfully!');
          this.$router.push('/drivers');
        } catch (error) {
          console.error('Error updating driver:', error);
          this.$toast.error(error.message || 'An error occurred while updating the driver');
        }
      }
    }
  };
  </script>
  
  <style scoped>
  .modal-content {
    background-color: transparent;
    border: none;
  }
  
  .modal-header {
    border-bottom: none;
    padding: 15px 20px;
  }
  
  .modal-title {
    color: white;
    font-weight: bold;
    font-size: 24px;
  }
  
  .infobox {
    position: relative;
    width: 100%;
    margin-bottom: 15px;
  }
  
  .fieldOuter input, .fieldOuter select {
    width: 100%;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 4px;
    background-color: #f8f9fa;
    color: #333;
  }
  
  .fieldOuter label {
    position: absolute;
    top: -10px;
    left: 10px;
    background-color: rgba(82, 65, 76, 1);
    padding: 0 5px;
    color: white;
    font-size: 12px;
  }
  
  .buttons {
    margin-top: 20px;
  }
  
  .cancle, .submit {
    padding: 10px 20px;
    border-radius: 4px;
    cursor: pointer;
    margin-left: 10px;
  }
  
  .cancle {
    background-color: #dc3545;
    color: white;
  }
  
  .submit {
    background-color: #28a745;
    color: white;
  }
  
  .icon1 {
    margin-left: 10px;
    cursor: pointer;
    display: flex;
    align-items: center;
  }
  
  .form-select {
    height: 40px;
  }
  </style>