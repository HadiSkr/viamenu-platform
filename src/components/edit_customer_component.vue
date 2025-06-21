<template>
  <div class="class-1">
    <!-- Header -->
    <AppHeader title="Edit Customer" />

    <!-- Customer Form -->
    <div class="container mt-4">
      <div class="row">
        <div class="col-12">
          <h2>Customer Details</h2>
          <form @submit.prevent="handleRegister">
            <!-- Basic Info -->
            <div class="form-row">
              <div class="form-group col-md-12">
                <label for="name">Name</label>
                <div class="input-group">
                  <input
                    type="text"
                    class="form-control"
                    id="name"
                    placeholder="Name"
                    v-model="form.name"
                    ref="nameInput"
                    required
                  >
                  <div class="input-group-append">
                    <button  class="btn btn-outline-secondary" type="button" @click="openKeypad('nameInput')">
                      <i class="fas fa-keyboard"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group col-md-12">
                <label for="phone">Phone Number</label>
                <div class="input-group">
                  <input
                    type="text"
                    class="form-control"
                    id="phone"
                    placeholder="Phone Number"
                    v-model="form.phone"
                    ref="phoneInput"
                    required
                  >
                  <div class="input-group-append">
                    <button class="btn btn-outline-secondary" type="button" @click="openNumberPad">
                      <i class="fas fa-keyboard"></i>
                    </button>
                  </div>
                </div>
                <NumericKeypad 
                  ref="numericKeypad"
                  :target-input="$refs.phoneInput"
                  @update:value="updatePhoneNumber"
                  @cancel="closeKeypad"
                />
              </div>
            </div>

            <!-- Credit Checkbox -->
            <div class="form-row">
              <div class="form-group col-md-12">
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    id="credit"
                    v-model="form.credit"
                  >
                  <label class="form-check-label" for="credit">Credit Customer</label>
                </div>
              </div>
            </div>

            <!-- Address Sections -->
            <div class="form-row" v-for="(address, index) in form.addresses" :key="index">
              <div class="form-group col-md-12">
                <div class="card mb-3">
                  <div class="card-header d-flex justify-content-between align-items-center">
                    <h6 class="mb-0">
                      <span v-if="index === 0">Primary Address</span>
                      <span v-else>Additional Address {{ index + 1 }}</span>
                    </h6>
                    <div>
                      <button type="button" @click="editAddress(index)" class="btn btn-sm btn-primary ml-2">
                        <i class="fas fa-edit"></i> Edit
                      </button>
                      <button type="button" v-if="index > 0" @click="removeAddress(index)" class="btn btn-sm btn-danger ml-2">
                        <i class="fas fa-trash"></i> Delete
                      </button>
                    </div>
                  </div>
                  <div class="card-body">
                    <template v-if="!editAddresses[index]">
                      <p class="card-text">
                        {{ address.area }} {{ address.street }} {{ address.build }} {{ address.flat }} {{ address.floor }}
                      </p>
                    </template>
                    <template v-else>
                      <!-- Edit fields for address -->
                      <div v-if="index > 0" class="form-row">
                        <div class="form-group col-md-12">
                          <label :for="`title${index}`">Address Title</label>
                          <div class="input-group">
                            <input
                              type="text"
                              class="form-control"
                              :id="`title${index}`"
                              placeholder="Address Title"
                              v-model="address.title"
                              :ref="`title${index}`"
                            >
                            <div class="input-group-append">
                              <button class="btn btn-outline-secondary" type="button" @click="openKeypad(`title${index}`)">
                                <i class="fas fa-keyboard"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div class="form-row">
                        <div class="form-group col-md-12">
                          <label :for="`area${index}`">Area</label>
                          <div class="input-group">
                            <input
                              type="text"
                              class="form-control"
                              :id="`area${index}`"
                              :placeholder="'Area' + (index === 0 ? '' : '')"
                              v-model="address.area"
                              :ref="`area${index}`"
                            >
                            <div class="input-group-append">
                              <button class="btn btn-outline-secondary" type="button" @click="openKeypad(`area${index}`)">
                                <i class="fas fa-keyboard"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div class="form-row">
                        <div class="form-group col-md-12">
                          <label :for="`street${index}`">Street</label>
                          <div class="input-group">
                            <input
                              type="text"
                              class="form-control"
                              :id="`street${index}`"
                              :placeholder="'Street' + (index === 0 ? ' ' : '')"
                              v-model="address.street"
                              :ref="`street${index}`"
                            >
                            <div class="input-group-append">
                              <button class="btn btn-outline-secondary" type="button" @click="openKeypad(`street${index}`)">
                                <i class="fas fa-keyboard"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div class="form-row">
                        <div class="form-group col-md-12">
                          <label :for="`build${index}`">Building</label>
                          <div class="input-group">
                            <input
                              type="text"
                              class="form-control"
                              :id="`build${index}`"
                              :placeholder="'Building' + (index === 0 ? '' : '')"
                              v-model="address.build"
                              :ref="`build${index}`"
                            >
                            <div class="input-group-append">
                              <button class="btn btn-outline-secondary" type="button" @click="openKeypad(`build${index}`)">
                                <i class="fas fa-keyboard"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div class="form-row">
                        <div class="form-group col-md-12">
                          <label :for="`floor${index}`">Floor</label>
                          <div class="input-group">
                            <input
                              type="text"
                              class="form-control"
                              :id="`floor${index}`"
                              :placeholder="'Floor' + (index === 0 ? '' : '')"
                              v-model="address.floor"
                              :ref="`floor${index}`"
                            >
                            <div class="input-group-append">
                              <button class="btn btn-outline-secondary" type="button" @click="openKeypad(`floor${index}`)">
                                <i class="fas fa-keyboard"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div class="form-row">
                        <div class="form-group col-md-12">
                          <label :for="`flat${index}`">Flat</label>
                          <div class="input-group">
                            <input
                              type="text"
                              class="form-control"
                              :id="`flat${index}`"
                              :placeholder="'Flat' + (index === 0 ? '' : '')"
                              v-model="address.flat"
                              :ref="`flat${index}`"
                            >
                            <div class="input-group-append">
                              <button class="btn btn-outline-secondary" type="button" @click="openKeypad(`flat${index}`)">
                                <i class="fas fa-keyboard"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div class="d-flex mt-3">
                        <button @click="saveAddress(index)" class="btn btn-success mr-2">
                          <i class="fas fa-save"></i> Save
                        </button>
                        <button @click="cancelEdit(index)" class="btn btn-secondary">
                          <i class="fas fa-times"></i> Cancel
                        </button>
                      </div>
                    </template>
                  </div>
                </div>
              </div>
            </div>

            <div class="form-row" v-if="canAddAddress">
              <div class="form-group col-md-12">
                <button class="btn btn-outline-primary" @click="addAddress" type="button">
                  <i class="fas fa-plus"></i> Add Another Address
                </button>
              </div>
            </div>

            <!-- Buttons -->
            <div class="form-row">
              <div class="form-group col-12 d-flex justify-content-between">
                <button type="button" class="btn btn-secondary" @click="handlecancel">
                   Cancel
                </button>
                <button type="submit" class="btn updatecat">
                  <i class="fas fa-save"></i> Update Customer
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
    <Keypad ref="keypad" @cancel="closeKeypad"/>
  </div>
</template>

<script>
import NumericKeypad from './NumericKeypad.vue';
import Keypad from './keypad_popup_component.vue';

export default {
  components: {
    Keypad,
    NumericKeypad
  },
  data() {
    return {
      editAddresses: [false, false, false],
      addressBackup: [{}, {}, {}],
      form: {
        name: '',
        phone: '',
        credit: false,
        registration_date: null,
        addresses: Array(3).fill().map(() => ({
          title: '',
          area: '',
          street: '',
          build: '',
          floor: '',
          flat: ''
        }))
      },
      customerId: ''
    };
  },
  computed: {
    filteredAddresses() {
      return this.form.addresses.filter((address, index) => {
        return index === 0 || address.title || address.area || this.editAddresses[index];
      });
    },
    canAddAddress() {
      return this.form.addresses.length < 3;
    }
  },
  mounted() {
    this.customerId = this.$route.params.id; 
    this.fetchUserData();
  },
  methods: {
    editAddress(index) {
      this.addressBackup[index] = {...this.form.addresses[index]};
      this.editAddresses = [...this.editAddresses]; 
      this.editAddresses[index] = true;
    },
    saveAddress(index) {
      this.editAddresses = [...this.editAddresses]; 
      this.editAddresses[index] = false;
    },
    cancelEdit(index) {
      this.form.addresses = [...this.form.addresses]; 
      this.form.addresses[index] = {...this.addressBackup[index]};
      this.editAddresses = [...this.editAddresses]; 
      this.editAddresses[index] = false;
    },
    removeAddress(index) {
      if (confirm('Are you sure you want to remove this address?')) {
        this.form.addresses = [...this.form.addresses]; 
        this.form.addresses[index] = {
          title: '',
          area: '',
          street: '',
          build: '',
          floor: '',
          flat: ''
        };
        this.editAddresses = [...this.editAddresses];
        this.editAddresses[index] = false;
      }
    },
    addAddress() {
      if (this.form.addresses.length < 3) {
        const emptyIndex = this.form.addresses.findIndex((addr, index) => 
          index > 0 && !addr.title && !addr.area
        );
        
        if (emptyIndex !== -1) {
          this.editAddress(emptyIndex);
        } else if (this.form.addresses.length < 3) {
          this.form.addresses.push({
            title: '',
            area: '',
            street: '',
            build: '',
            floor: '',
            flat: ''
          });
          this.editAddresses.push(false);
          this.addressBackup.push({});
          this.editAddress(this.form.addresses.length - 1);
        }
      }
    },
    openKeypad(inputRef) {
      this.$refs.keypad.setTargetInput(this.$refs[inputRef]);
    },
    openNumberPad() {
      this.$refs.keypad.setTargetInput(this.$refs.phoneInput);
    },
    updatePhoneNumber(value) {
      this.form.phone = value;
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
    handlecancel() {
      this.$router.push('/customers');
    },
    async fetchUserData() {
      try {
        this.$root.isLoading = true; 
        this.loading = true;
        const response = await fetch(`${this.$BASE_API_URL}/api/customers/${this.customerId}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('authToken')}`
          }
        });
        const data = await response.json();
        // Update form with fetched data
        this.form = {
          ...this.form,
          ...data.data,
          addresses: data.data.addresses || this.form.addresses
        };
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
      finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
    },
    async handleRegister() {
      try {
        this.$root.isLoading = true; 
        this.loading = true;
        const response = await fetch(`${this.$BASE_API_URL}/api/customers/${this.customerId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('authToken')}`
          },
          body: JSON.stringify(this.form)
        });
        if (response.ok) {
          this.$router.push('/customers');
        }
      } catch (error) {
        console.error('Error updating customer:', error);
      }
      finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
    }
  }
};
</script>

<style scoped>
.class-1 {
  font-family: 'Poppins', sans-serif;
}

.updatecat {
  background-color: #4caf50;
  color: #fff;
}

.card {
  border-radius: 0.25rem;
  padding: 20px;
    border-radius: 8px;
    margin-bottom: 20px;
    border: 1px solid #dee2e6;
    background-color: unset !important;
}

.card-header {
  border-bottom: 1px solid rgba(0, 0, 0, 0.125);
  background-color: rgb(255 253 253 / 3%);
}

.input-group-append button {
  border-left: 0;
}


</style>