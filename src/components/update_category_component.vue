<template>
    <div class="class-1">
      <!-- Header -->
      <AppHeader title="Update Category" />
  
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
                  <input
                    type="text"
                    class="form-control"
                    :id="`name_${language.id}`"
                    :placeholder="`Enter Category Name in ${language.fullName}`"
                    v-model="form.names[language.id]"
                  >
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
                  <button type="submit" class="btn updatecat">Update Category</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
  
      <!-- Footer -->
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  export default {
    data() {
      return {
        categoryId: null,
        languages: [], 
        categories: [], 
        imagePreview: null,
        form: {
          names: {}, 
          printerIds: [], 
          erpWarehouse: '',
          parentId: '',
          isGroup: false, 
          isSuspend: false, 
          is_process: false, 
          categoryImage: null,
          branchId: 1, 
        },
      };
    },
    created() {
      this.fetchCategories()
      this.categoryId = this.$route.params.id;
  
      const storedLanguages = localStorage.getItem('languages');
      if (storedLanguages) {
        this.languages = JSON.parse(storedLanguages).reverse();
      }
  
      // Fetch the category data
      this.fetchCategoryData();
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
      async fetchCategoryData() {
  try {
    this.$root.isLoading = true; 
          this.loading = true;
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${this.$BASE_API_URL}/api/categories/${this.categoryId}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const category = data.data;

      // Initialize names object with all languages
      const names = {};
      this.languages.forEach(language => {
        // Find if this language exists in the category data
        const langData = category.languages.find(lang => lang.langId === language.id);
        names[language.id] = langData ? langData.name : '';
      });

      // Map printer IDs (convert numbers to strings for v-model compatibility)
      const printerIds = category.printers.map(printer => printer.id.toString());

      // Update form
      this.form = {
        names: names,
        printerIds: printerIds,
        erpWarehouse: category.ERP_warehouse || '',
        parentId: category.parentId ? category.parentId.toString() : '',
        isGroup: category.isGroup === 1,
        isSuspend: category.isSuspend === 1,
        is_process: category.is_process === 1,
        categoryImage: null,
        branchId: category.branchId,
      };

      // Set image preview if image exists
      if (category.image) {
        this.imagePreview = category.image;
      }
    } else {
      console.error('Failed to fetch category data');
    }
  } catch (error) {
    console.error('Error fetching category data:', error);
  }
  finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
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
},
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
      async submitForm() {
  try {
    this.$root.isLoading = true; 
          this.loading = true;
    const formData = new FormData();

    formData.append('isSuspend', this.form.isSuspend ?'1' : '0');
    formData.append('isGroup', this.form.isGroup ? '1' : '0');

    formData.append('ERP_warehouse', this.form.erpWarehouse);
    formData.append('branchId', this.form.branchId.toString());
    formData.append('parentId', this.form.parentId.toString());
    formData.append('is_process', this.form.is_process ? "1" : "0");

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
  //   const isDuplicate = this.categories.some(category => {
  //   return this.languages.every(lang => {
  //     const langName = category.languages.find(l => l.langId === lang.id)?.name;
  //     return langName === this.form.names[lang.id];
  //   });
  // });
  
  // if (isDuplicate) {
  //   this.$toast.error('A category with these exact names already exists');
  //   return;
  // }
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${this.$BASE_API_URL}/api/categories/update/${this.categoryId}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to update category");
    }

    this.$toast.success('Category updated successfully!');
    this.$router.push({ name: 'CategoriesComponent' });
  } catch (error) {
    console.error('Error:', error);
    this.$toast.error(error.message || 'An error occurred.');
  }
  finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
},
      cancelForm() {
        this.$router.push({ name: 'CategoriesComponent' });
      },
    },
  };
  </script>
  
  <style scoped>
  /* Add your custom styles here */
  .class-1 {
    font-family: 'Poppins', sans-serif;
  }
  
  .logo_icon {
    max-width: 100px;
  }
  
  .updatecat {
    background-color: #4caf50;
    color: #fff;
  }
  </style>