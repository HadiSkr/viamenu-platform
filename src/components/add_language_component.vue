<template>
  <div class="class-1">
    <!-- Header -->
    <app-header />

    <!-- Language Form -->
    <div class="container mt-4">
      <div class="row">
        <div class="col-12">
          <h2>Add New Language</h2>
          <form @submit.prevent="submitForm">
            <!-- Full Name -->
            <div class="form-row">
              <div class="form-group col-md-12">
                <label for="fullName">Full Name</label>
                <div class="searchbyphone d-flex flex-row">
                  <div class="infobox fieldOuter w-100">
                    <input
                      type="text"
                      class="form-control"
                      id="fullName"
                      placeholder="Enter full language name (e.g., English)"
                      v-model="form.fullName"
                      ref="fullName"
                      required
                    >
                  </div>
                  <span class="icon1 icon2" @click="openKeypad('fullName')">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                      <!-- Keyboard icon SVG -->
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            <!-- Short Name -->
            <div class="form-row">
              <div class="form-group col-md-12">
                <label for="shortName">Short Code</label>
                <div class="searchbyphone d-flex flex-row">
                  <div class="infobox fieldOuter w-100">
                    <input
                      type="text"
                      class="form-control"
                      id="shortName"
                      placeholder="Enter short code (e.g., en)"
                      v-model="form.shortName"
                      ref="shortName"
                      required
                      maxlength="2"
                    >
                  </div>
                  <span class="icon1 icon2" @click="openKeypad('shortName')">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                      <!-- Keyboard icon SVG -->
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            <!-- Direction -->
            <div class="form-row">
              <div class="form-group col-md-12">
                <label for="direction">Text Direction</label>
                <select
  class="form-control"
  id="direction"
  v-model="form.direction"
  required
>
  <option value="1">Right-to-Left (RTL)</option>
  <option value="0">Left-to-Right (LTR)</option>
</select>
              </div>
            </div>

            <!-- Language File -->
            <div class="form-row">
              <div class="form-group col-md-12">
                <label for="languageFile">Language File (JSON)</label>
                <input
                  type="file"
                  class="form-control-file"
                  id="languageFile"
                  @change="handleFileUpload"
                  accept=".json"
                >
              </div>
            </div>

            <!-- Default Language -->
            <div class="form-row">
              <div class="form-group col-md-12">
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    id="isDefault"
                    v-model="form.isDefault"
                  >
                  <label class="form-check-label" for="isDefault">Set as default language</label>
                </div>
              </div>
            </div>

            <!-- Is Active -->
            <div class="form-row">
              <div class="form-group col-md-12">
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    id="isActive"
                    v-model="form.isActive"
                  >
                  <label class="form-check-label" for="isActive">Active Language</label>
                </div>
              </div>
            </div>

            <!-- Buttons -->
            <div class="form-row">
              <div class="form-group col-12 d-flex justify-content-between">
                <button type="button" class="btn btn-secondary" @click="cancelForm">Cancel</button>
                <button type="submit" class="btn btn-primary">Add Language</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>

    <Keypad 
      ref="keypad"
      :target-input="currentInputRef"
      @update:value="updateInputValue"
      @cancel="closeKeypad"
    />
  </div>
</template>

<script>
import Keypad from './keypad_popup_component.vue';
import { Modal } from 'bootstrap';

export default {
  components: {
    Keypad
  },
  
  data() {
    return {
      form: {
        fullName: '',
        shortName: '',
        direction: '2',
        languageFile: null,
        isDefault: false,
        isActive: true,
        branchId: localStorage.getItem('branchId')
      },
      currentInputRef: null,
      currentInputName: null,
      keypadModal: null
    };
  },
  mounted() {
    this.$nextTick(() => {
      const modalElement = this.$refs.keypad.$el;
      this.keypadModal = new Modal(modalElement);
    });
  },
  methods: {
   async submitForm() {
  try {
    this.$root.isLoading = true;
    
    const token = localStorage.getItem('authToken');
    
    // First check if language with this shortName already exists
    const checkResponse = await fetch(`${this.$BASE_API_URL}/api/languages`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!checkResponse.ok) {
      throw new Error('Failed to check existing languages');
    }

    const checkData = await checkResponse.json();
    
    // Check if the shortName already exists in the returned data
    const languageExists = checkData.data.some(
      lang => lang.shortName.toLowerCase() === this.form.shortName.toLowerCase()
    );

    if (languageExists) {
      this.$toast.error('A language with this short code already exists');
      return;
    }

    // Prepare form data
    const formData = new FormData();
    formData.append('fullName', this.form.fullName);
    formData.append('shortName', this.form.shortName);
    formData.append('direction', this.form.direction === '2' ? '0' : '1'); 
    formData.append('isDefault', this.form.isDefault ? '1' : '0');
    formData.append('isSuspend', this.form.isActive ? '0' : '1');
    formData.append('branchId', this.form.branchId);
    
    if (this.form.languageFile) {
      formData.append('languageFile', this.form.languageFile);
    }

    // Submit the form
    const response = await fetch(`${this.$BASE_API_URL}/api/languages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });

    const responseData = await response.json();
    
    if (response.ok && responseData.status) {
      this.$toast.success(responseData.message || 'Language added successfully!');
      this.$router.go(-1);

    } else {
      throw new Error(responseData.message || 'Failed to add language');
    }
  } catch (error) {
    console.error('Error submitting form:', error);
    this.$toast.error(error.message || 'An error occurred. Please try again.');
  } finally {
    this.$root.isLoading = false;
  }
},
    handleFileUpload(event) {
      const file = event.target.files[0];
      if (file && file.type === 'application/json') {
        this.form.languageFile = file;
      } else {
        this.$toast.error('Please upload a valid JSON file');
        event.target.value = '';
      }
    },
    cancelForm() {
      this.$router.go(-1);
    },
    openKeypad(inputRef) {
      this.currentInputRef = this.$refs[inputRef];
      this.currentInputName = inputRef;
      this.keypadModal.show();
    },
    updateInputValue(value) {
      if (this.currentInputRef) {
        this.currentInputRef.value = value;
        this.form[this.currentInputName] = value;
      }
    },
    closeKeypad() {
      if (this.keypadModal) {
        this.keypadModal.hide();
      }
      this.removeBackdrop();
      this.currentInputRef = null;
      this.currentInputName = null;
    },
    removeBackdrop() {
      const backdrops = document.querySelectorAll('.modal-backdrop');
      backdrops.forEach(backdrop => backdrop.remove());
      document.body.classList.remove('modal-open');
      document.body.style.paddingRight = '';
    }
  }
};
</script>

<style scoped>
/* Reuse the same styles from your category component */
.searchbyphone {
  position: relative;
}

.infobox.fieldOuter {
  position: relative;
  width: 100%;
}

.icon1.icon2 {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 38px;
  background: #f8f9fa;
  border: 1px solid #ced4da;
  border-left: none;
  cursor: pointer;
}

.icon1.icon2 svg {
  width: 20px;
  height: 20px;
  fill: #495057;
}

.form-control {
  border-radius: 0.25rem 0 0 0.25rem !important;
}

.class-1 {
  font-family: 'Poppins', sans-serif;
}

.btn-primary {
  background-color: #4caf50;
  border-color: #4caf50;
}

.btn-primary:hover {
  background-color: #3e8e41;
  border-color: #3e8e41;
}
</style>