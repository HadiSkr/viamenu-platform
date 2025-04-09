<template>
  <div class="class-1">
    <!-- Header -->
    <div class="d-flex flex-column" id="home-profile">
      <div class="header_row d-flex flex-column flex-sm-row justify-content-center align-items-center justify-content-sm-between">
        <div>
          <img class="logo_icon" src="../assets/LOGO _ HOME.png" alt="">
        </div>
        <div>
          <h1 style="font-weight: bold;">Add New Category</h1>
        </div>
        <div class="d-flex flex-column">
          <div class="d-flex flex-row justify-content-center justify-content-sm-end">Username</div>
          <div class="d-flex flex-row justify-content-center justify-content-sm-end">Restaurant Name</div>
          <div class="d-flex flex-row justify-content-center justify-content-sm-end">
            <span>27/03/2025</span>
            <span> | </span>
            <span>04:40 PM</span>
          </div>
        </div>
      </div>
    </div>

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
                >
                  <option value="1">Category 1</option>
                  <option value="2">Category 2</option>
                  <option value="3">Category 3</option>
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
            <div class="form-row">
              <div class="form-group col-md-12">
                <label for="categoryImage">Category Image</label>
                <input
                  type="file"
                  class="form-control-file"
                  id="categoryImage"
                  @change="handleImageUpload"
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

    <!-- Footer -->
    <div class="home_body d-flex flex-column justify-content-between">
      <div class="txtfooter d-flex flex-row justify-content-center align-items-center">
        Powered By: UNiFi Middle East
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      languages: [], 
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
    const storedLanguages = localStorage.getItem('languages');
    if (storedLanguages) {
      this.languages = JSON.parse(storedLanguages);
    }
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
      alert('Category added successfully!');
      this.cancelForm(); 
    } else {
      const responseText = await response.text();
      console.error('Failed to add category. Response:', responseText);
      alert('Failed to add category. Please try again.');
    }
  } catch (error) {
    console.error('Error submitting form:', error);
    alert('An error occurred. Please try again.');
  }
},
    handleImageUpload(event) {
      const file = event.target.files[0];
      if (file) {
        this.form.categoryImage = file;
        console.log('Image Uploaded:', file);
      }
    },
    // Cancel form
    cancelForm() {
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
.addcat{
  background-color: #4caf50;
  color: #fff;
}
</style>