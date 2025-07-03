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
    v-for="category in groupCategories" 
    :key="category.id" 
    :value="category.id"
  >
  {{ getCategoryName(category) }}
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
            <!-- <div class="form-row">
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
            </div> -->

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
        branchId: localStorage.getItem('branchId'), 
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
    console.log(this.categories); 
    this.$nextTick(() => {
      const modalElement = this.$refs.keypad.$el;
      this.keypadModal = new Modal(modalElement);
    });
  },
  computed: {
  groupCategories() {
    return this.categories.filter(category => category.isGroup === 1);
  }
},
  methods: {
    getCategoryName(category) {
    if (category.languages && category.languages.length > 0) {
      return category.languages[0].name;
    }
    return `Category ${category.id}`;
  },
    async submitForm() {
      try {
        this.$root.isLoading = true; 
        this.loading = true;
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
        const isDuplicate = this.categories.some(category => {
    return this.languages.every(lang => {
      const langName = category.languages.find(l => l.langId === lang.id)?.name;
      return langName === this.form.names[lang.id];
    });
  });
  
  if (isDuplicate) {
    this.$toast.error('A category with these exact names already exists');
    return;
  }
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
      finally {
      this.$root.isLoading = false;
      this.loading = false;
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
    this.$root.isLoading = true; 
    this.loading = true;
    const response = await axios.get(`${this.$BASE_API_URL}/api/categories`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log('API Response:', response.data); 
    if (response.data.status && response.data.data) {
      this.categories = response.data.data;
      console.log('Categories set:', this.categories); 
    }
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
  finally {
      this.$root.isLoading = false;
      this.loading = false;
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
        branchId: localStorage.getItem('branchId'),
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