<template>
  <div class="edit-branch">
    <AppHeader />
    <h2>Edit Branch</h2>
    <form @submit.prevent="updateBranch">
      <div>
        <label>Name (English):</label>
        <input v-model="branch.nameEn" type="text" />
      </div>
      <div>
        <label>Name (Arabic):</label>
        <input v-model="branch.nameAr" type="text" />
      </div>
      <div>
        <label>Address (English):</label>
        <input v-model="branch.addressEn" type="text" />
      </div>
      <div>
        <label>Address (Arabic):</label>
        <input v-model="branch.addressAr" type="text" />
      </div>
      <div>
        <label>Timing (English):</label>
        <input v-model="branch.timingEn" type="text" />
      </div>
      <div>
        <label>Timing (Arabic):</label>
        <input v-model="branch.timingAr" type="text" />
      </div>
      <div>
        <label>Latitude:</label>
        <input v-model="branch.latitude" type="text" />
      </div>
      <div>
        <label>Longitude:</label>
        <input v-model="branch.longitude" type="text" />
      </div>
      <div>
        <label>Invoice Header (English):</label>
        <input v-model="branch.invoiceHeaderEn" type="text" />
      </div>
      <div>
        <label>Invoice Header (Arabic):</label>
        <input v-model="branch.invoiceHeaderAr" type="text" />
      </div>
      <button type="button" @click="cancelEdit">Cancel</button>
      <button type="submit">Update</button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      branch: {
        nameEn: 'Business Bay Branch',
        nameAr: 'الخليج التجاري',
        addressEn: 'Building 10 - Shop 6 - Business Bay',
        addressAr: 'بناء رقم 10 - محل رقم 6 - الخليج التجاري',
        timingEn: '24/7',
        timingAr: 'على مدار الساعة',
        latitude: '25.200175',
        longitude: '55.2743764',
        invoiceHeaderEn: 'Text Text Text',
        invoiceHeaderAr: 'Text Text Text'
      }
    };
  },
  methods: {
    updateBranch() {
      console.log('Branch updated:', this.branch);
    },
    cancelEdit() {
      this.$router.go(-1);
      console.log('Edit cancelled');
    }
  }
};
</script>

<style scoped>
.edit-branch {
  max-width: 600px;
  margin: auto;
}
form div {
  margin-bottom: 10px;
}
label {
  display: block;
  margin-bottom: 5px;
}
input {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
}
button {
  margin-right: 10px;
  padding: 10px 20px;
}
</style>