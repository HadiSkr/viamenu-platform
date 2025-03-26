<template>
    <div class="class-1">
      <!-- Header -->
      <div class="d-flex flex-column" id="home-profile">
        <div class="header_row d-flex flex-column flex-sm-row justify-content-center align-items-center justify-content-sm-between">
          <div>
            <img class="logo_icon" src="../assets/LOGO _ HOME.png" alt="">
          </div>
          <div>
            <h1 style="font-weight: bold;">Edit Product</h1>
          </div>
          <div class="d-flex flex-column">
            <div class="d-flex flex-row justify-content-center justify-content-sm-end">Username</div>
            <div class="d-flex flex-row justify-content-center justify-content-sm-end">Restaurant Name</div>
            <div class="d-flex flex-row justify-content-center justify-content-sm-end">
              <span>{{ currentDate }}</span>
              <span> | </span>
              <span>{{ currentTime }}</span>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Product Form -->
      <div class="container mt-4">
        <div class="row">
          <div class="col-12">
            <h2>Product Details</h2>
            <form @submit.prevent="submitForm">
              <!-- Name Inputs for Each Language -->
              <div class="form-row" v-for="language in languages" :key="language.id">
                <div class="form-group col-md-12">
                  <label :for="`name_${language.id}`">Name ({{ language.fullName }})</label>
                  <input
                    type="text"
                    class="form-control"
                    :id="`name_${language.id}`"
                    :placeholder="`Enter Product Name in ${language.fullName}`"
                    v-model="form.names[language.id]"
                    required
                  >
                </div>
              </div>
  
              <!-- Price and Cost -->
              <div class="form-row">
                <div class="form-group col-md-6">
                  <label for="price">Price</label>
                  <input
                    type="number"
                    step="0.01"
                    class="form-control"
                    id="price"
                    v-model="form.price"
                    required
                  >
                </div>
                <div class="form-group col-md-6">
                  <label for="cost">Cost</label>
                  <input
                    type="number"
                    step="0.01"
                    class="form-control"
                    id="cost"
                    v-model="form.cost"
                    required
                  >
                </div>
              </div>
  
              <!-- Preparation Time -->
              <div class="form-row">
                <div class="form-group col-md-12">
                  <label for="prepare">Preparation Time (minutes)</label>
                  <input
                    type="number"
                    class="form-control"
                    id="prepare"
                    v-model="form.prepare"
                    required
                  >
                </div>
              </div>
  
              <!-- ERP Item -->
              <div class="form-row">
                <div class="form-group col-md-12">
                  <label for="erpItem">ERP Item Code</label>
                  <input
                    type="text"
                    class="form-control"
                    id="erpItem"
                    v-model="form.ERP_Item"
                  >
                </div>
              </div>
  
              <!-- Status Checkboxes -->
              <div class="form-row">
                <div class="form-group col-md-12">
                  <div class="form-check">
                    <input
                      class="form-check-input"
                      type="checkbox"
                      id="isSuspend"
                      v-model="form.isSuspend"
                    >
                    <label class="form-check-label" for="isSuspend">Suspend Product</label>
                  </div>
                  <div class="form-check">
                    <input
                      class="form-check-input"
                      type="checkbox"
                      id="isHotKey"
                      v-model="form.isHotKey"
                    >
                    <label class="form-check-label" for="isHotKey">Hot Key Item</label>
                  </div>
                  <div class="form-check">
                    <input
                      class="form-check-input"
                      type="checkbox"
                      id="isDualMenu"
                      v-model="form.isDualMenu"
                    >
                    <label class="form-check-label" for="isDualMenu">Dual Menu Item</label>
                  </div>
                </div>
              </div>
  
              <!-- Product Image -->
              <div class="form-row">
                <div class="form-group col-md-12">
                  <label for="productImage">Product Image</label>
                  <input
                    type="file"
                    class="form-control-file"
                    id="productImage"
                    @change="handleImageUpload"
                  >
                  <img v-if="form.existingImage" :src="form.existingImage" class="img-thumbnail mt-2" style="max-width: 200px;">
                </div>
              </div>
  
              <!-- Buttons -->
              <div class="form-row">
                <div class="form-group col-12 d-flex justify-content-between">
                  <button type="button" class="btn btn-secondary" @click="cancelForm">Cancel</button>
                  <button type="submit" class="btn editproduct">Update Product</button>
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
        currentDate: "",
        currentTime: "",
        productId: this.$route.params.id, // Get product ID from route
        form: {
          catId: "",
          cost: "",
          price: "",
          prepare: "",
          image: null,
          existingImage: null,
          names: {},
          isSuspend: false,
          isHotKey: false,
          ERP_Item: "",
          isDualMenu: false
        },
      };
    },
    created() {
      this.fetchProduct();
      this.updateDateTime();
      setInterval(this.updateDateTime, 1000);
      
      const storedLanguages = localStorage.getItem('languages');
      if (storedLanguages) {
        this.languages = JSON.parse(storedLanguages);
      }
    },
    methods: {
      async fetchProduct() {
        try {
          const token = localStorage.getItem('authToken');
          const response = await fetch(`${this.$BASE_API_URL}/api/products/${this.productId}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          
          if (response.ok) {
            const data = await response.json();
            if (data.status) {
              this.populateForm(data.data);
            }
          } else {
            throw new Error('Failed to fetch product');
          }
        } catch (error) {
          console.error("Error fetching product:", error);
          alert('Error loading product data');
        }
      },
      
      populateForm(productData) {
        this.form = {
          catId: productData.catId,
          cost: productData.cost,
          price: productData.price,
          prepare: productData.prepare,
          image: null,
          existingImage: productData.image,
          names: {},
          isSuspend: Boolean(productData.isSuspend),
          isHotKey: Boolean(productData.isHotKey),
          ERP_Item: productData.ERP_Item || "",
          isDualMenu: Boolean(productData.isDualMenu)
        };
        
        // Populate names for each language
        if (productData.languages && productData.languages.length > 0) {
          productData.languages.forEach(lang => {
            this.form.names[lang.langId] = lang.name;
          });
        }
      },
      
      updateDateTime() {
        const now = new Date();
        this.currentDate = now.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        });
        this.currentTime = now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });
      },
      
      handleImageUpload(event) {
        const file = event.target.files[0];
        if (file) {
          this.form.image = file;
          this.form.existingImage = URL.createObjectURL(file); 
        }
      },
      
      cancelForm() {
        this.$router.push(`/catproducts/${this.form.catId}`);
      },
      
      async submitForm() {
        try {
          const formData = new FormData();
          
          // Append basic fields
          formData.append('catId', this.form.catId);
          formData.append('cost', this.form.cost);
          formData.append('price', this.form.price);
          formData.append('prepare', this.form.prepare);
          formData.append('isSuspend', this.form.isSuspend ? "1" : "0");
          formData.append('isHotKey', this.form.isHotKey ? "1" : "0");
          formData.append('ERP_Item', this.form.ERP_Item);
          formData.append('isDualMenu', this.form.isDualMenu ? "1" : "0");
          
          // Append names for each language
          this.languages.forEach((language, index) => {
            formData.append(`names[${index}][langId]`, language.id.toString());
            formData.append(`names[${index}][name]`, this.form.names[language.id] || '');
          });
          
          // Append image if available
          if (this.form.image) {
            formData.append('image', this.form.image);
          }
          
          const token = localStorage.getItem('authToken');
          
          const response = await fetch(`${this.$BASE_API_URL}/api/products/update/${this.productId}`, {
            method: 'POST', // or PUT depending on your API
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: 'application/json',
            },
            body: formData,
          });
          
          if (response.ok) {
            alert('Product updated successfully!');
            this.$router.push(`/catproducts/${this.form.catId}`);
          } else {
            const errorData = await response.json();
            alert(errorData.message || 'Failed to update product');
          }
        } catch (error) {
          console.error('Error updating product:', error);
          alert('An error occurred while updating the product');
        }
      }
    },
  };
  </script>
  
  <style scoped>
  .class-1 {
    font-family: 'Poppins', sans-serif;
  }
  
  .logo_icon {
    max-width: 100px;
  }
  
  .editproduct {
    background-color: #2196F3;
    color: #fff;
  }
  
  /* Add any additional styles here */
  </style>