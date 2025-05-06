<template>
  <div class="class-1">
    <!-- Header -->
    <app-header />

    <!-- Category Form -->
    <div class="container mt-4">
      <div class="row">
        <div class="col-12">
          <h2>Category Details</h2>
          <form @submit.prevent="submitForm">
            <!-- Name Inputs for Each Language -->
            <div class="form-row" v-for="language in languages" :key="language.id">
              <div class="form-group col-md-12">
                <label :for="`name_${language.id}`">Name ({{ language.fullName }})</label>
                <div class="searchbyphone d-flex flex-row">
                  <div class="infobox fieldOuter w-100">
                    <input
                      type="text"
                      class="form-control"
                      :id="`name_${language.id}`"
                      :placeholder="`Enter Category Name in ${language.fullName}`"
                      v-model="form.names[language.id]"
                      :ref="`name_${language.id}`"
                    >
                  </div>
                  <span class="icon1 icon2" @click="openKeypad(`name_${language.id}`)">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                      <path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/>
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            <!-- Printer ID Checkboxes -->
            <div class="form-row">
              <div class="form-group col-md-12">
                <label>Printer ID</label>
                <div>
                  <div class="form-check">
                    <input
                      class="form-check-input"
                      type="checkbox"
                      id="juicePrinter"
                      value="1"
                      v-model="form.printerIds"
                    >
                    <label class="form-check-label" for="juicePrinter">Juice Printer</label>
                  </div>
                  <div class="form-check">
                    <input
                      class="form-check-input"
                      type="checkbox"
                      id="chinesePrinter"
                      value="2"
                      v-model="form.printerIds"
                    >
                    <label class="form-check-label" for="chinesePrinter">Chinese Printer</label>
                  </div>
                </div>
              </div>
            </div>

            <!-- ERP Warehouse Select -->
            <div class="form-row">
              <div class="form-group col-md-12">
                <label for="erpWarehouse">ERP Warehouse</label>
                <select
                  class="form-control"
                  id="erpWarehouse"
                  v-model="form.erpWarehouse"
                >
                  <option value="Warehouse A">Warehouse A</option>
                  <option value="Warehouse B">Warehouse B</option>
                  <option value="Warehouse C">Warehouse C</option>
                </select>
              </div>
            </div>

            <!-- Parent Category Select -->
            <div class="form-row">
  <div class="form-group col-md-12">
    <label for="parentCategory">Parent Category</label>
    <div class="searchbyphone d-flex flex-row">
      <div class="infobox fieldOuter w-100">
        <select
  class="form-control"
  id="parentCategory"
  v-model="form.parentId"
  ref="parentCategory"
>
  <option value="">Select a category</option>
  <option 
    v-for="category in categories" 
    :key="category.id" 
    :value="category.id"
  >
    {{ category.ERP_warehouse || `Category ${category.id}` }}
  </option>
</select>
      </div>
    </div>
  </div>
</div>

            <!-- Group Checkbox -->
            <div class="form-row">
              <div class="form-group col-md-12">
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    id="group"
                    v-model="form.isGroup"
                  >
                  <label class="form-check-label" for="group">Group</label>
                </div>
              </div>
            </div>

            <!-- Is Suspend Checkbox -->
            <div class="form-row">
              <div class="form-group col-md-12">
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    id="isSuspend"
                    v-model="form.isSuspend"
                  >
                  <label class="form-check-label" for="isSuspend">Is Suspend</label>
                </div>
              </div>
            </div>

            <!-- Is Process Checkbox -->
            <div class="form-row">
              <div class="form-group col-md-12">
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    id="is_process"
                    v-model="form.is_process"
                  >
                  <label class="form-check-label" for="is_process">Is Process</label>
                </div>
              </div>
            </div>

            <!-- Category Image -->
            <div class="form-row">
              <div class="form-group col-md-12">
                <label for="categoryImage">Category Image</label>
                <input
                  type="file"
                  class="form-control-file"
                  id="categoryImage"
                  @change="handleImageUpload"
                  required
                >
                <img 
                  v-if="imagePreview" 
                  :src="imagePreview" 
                  class="mt-2 img-thumbnail" 
                  style="max-height: 200px;"
                >
              </div>
            </div>

            <!-- Buttons -->
            <div class="form-row">
              <div class="form-group col-12 d-flex justify-content-between">
                <button type="button" class="btn btn-secondary" @click="cancelForm">Cancel</button>
                <button type="submit" class="btn addcat">Add Category</button>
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
import axios from 'axios';
export default {
  components: {
    Keypad
  },
  data() {
    return {
      categories: [], 
      languages: [], 
      form: {
        names: {}, 
        printerIds: [], 
        erpWarehouse: '',
        isGroup: false, 
        isSuspend: false,
        is_process: false, 
        parentId: '',
        categoryImage: null,
        branchId: 1, 
      },
      imagePreview: null,
      currentInputRef: null,
      currentInputName: null,
      keypadModal: null
    };
  },
  created() {
    this.fetchCategories();
    const storedLanguages = localStorage.getItem('languages');
    if (storedLanguages) {
      this.languages = JSON.parse(storedLanguages).reverse();
    }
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
        console.log('Form submitted');

        const formData = new FormData();

        formData.append('isSuspend', this.form.isSuspend ? '1' : '0'); 
        formData.append('isGroup', this.form.isGroup ? '1' : '0'); 
        formData.append('ERP_warehouse', this.form.erpWarehouse);
        formData.append('branchId', this.form.branchId.toString()); 
        formData.append('parentId', this.form.parentId.toString()); 
        formData.append('is_process', this.form.is_process ? '1' : '0');
        this.form.printerIds.forEach((printerId) => {
          formData.append('printerIds[]', printerId.toString());
        });

        this.languages.forEach((language, index) => {
          formData.append(`names[${index}][langId]`, language.id.toString()); 
          formData.append(`names[${index}][name]`, this.form.names[language.id] || ''); 
        });

        if (this.form.categoryImage) {
          formData.append('image', this.form.categoryImage);
        }

        for (let [key, value] of formData.entries()) {
          console.log(key, value);
        }

        const token = localStorage.getItem('authToken');

        const response = await fetch(`${this.$BASE_API_URL}/api/categories`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json', 
          },
          body: formData, 
        });

        if (response.ok) {
          const data = await response.json();
          console.log('Category added successfully:', data);
          this.$toast.success('Category added successfully!');
          this.cancelForm(); 
        } else {
          const responseText = await response.text();
          console.error('Failed to add category. Response:', responseText);
          this.$toast.error('Failed to add category. Please try again.');
        }
      } catch (error) {
        console.error('Error submitting form:', error);
        this.$toast.error('An error occurred. Please try again.');
      }
    },
    // handleImageUpload(event) {
    //   const file = event.target.files[0];
    //   if (file) {
    //     this.form.categoryImage = file;
    //     console.log('Image Uploaded:', file);
    //   }
    // },
    async fetchCategories() {
  const token = localStorage.getItem('authToken');
  try {
    const response = await axios.get(`${this.$BASE_API_URL}/api/categories/group`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log('API Response:', response.data); // Add this line
    if (response.data.status && response.data.data) {
      this.categories = response.data.data;
      console.log('Categories set:', this.categories); // Add this line
    }
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
},
    cancelForm() {
      this.$router.go(-1);
      this.form = {
        names: {},
        printerIds: [],
        erpWarehouse: '',
        parentId: '',
        isGroup: false,
        isSuspend: false,
        is_process: false,
        categoryImage: null,
        branchId: 1,
      };
      console.log('Form Cancelled');
    },
    openKeypad(inputRef) {
      this.currentInputRef = this.$refs[inputRef]?.[0] || this.$refs[inputRef];
      this.currentInputName = inputRef;
      this.keypadModal.show();
    },
    updateInputValue(value) {
      if (this.currentInputName) {
        if (this.currentInputName.startsWith('name_')) {
          const langId = this.currentInputName.split('_')[1];
          this.form.names[langId] = value;
        } else if (this.currentInputRef) {
          this.currentInputRef.value = value;
          // Trigger Vue's reactivity
          if (this.currentInputName === 'parentCategory') {
            this.form.parentId = value;
          }
        }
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
    },
    handleImageUpload(event) {
  const file = event.target.files[0];
  
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      this.imagePreview = e.target.result;
    };
    reader.readAsDataURL(file);
    
    this.form.categoryImage = file;
  } else {
    this.imagePreview = null;
    this.form.categoryImage = null;
  }
}
  }
};
</script>

<style scoped>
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

/* Add your custom styles here */
.class-1 {
  font-family: 'Poppins', sans-serif;
}

.logo_icon {
  max-width: 100px;
}
.addcat{
  background-color: #4caf50;
  color: #fff;
}
</style>