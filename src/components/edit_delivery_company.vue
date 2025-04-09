<template>
    <div class="class-1">
      <!-- Header -->
      <div class="d-flex flex-column" id="home-profile">
        <div class="header_row d-flex flex-column flex-sm-row justify-content-center align-items-center justify-content-sm-between">
          <div class="">
            <img class="logo_icon" src="../assets/LOGO _ HOME.png" alt="">
          </div>
          <div class="d-flex flex-column">
            <div class="d-flex flex-row justify-content-center justify-content-sm-end">
              Username
            </div>
            <div class="d-flex flex-row justify-content-center justify-content-sm-end">
              Restaurant Name
            </div>
            <div class="d-flex flex-row justify-content-center justify-content-sm-end">
              <span>{{ currentDate }}</span>
              <span> | </span>
              <span>{{ currentTime }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Update Delivery Company Form -->
      <div class="container mt-4">
        <div class="row">
          <div class="col-12">
            <h2>Update Delivery Company</h2>
            <div id="delivery">
                <div class="modal-dialog" role="document">
                    <div class="modal-content" >
                        <div style="margin: 25px; background-color: rgba(82, 65, 76, 1); border-radius: 5px;height: 100%;">
                            <div class="modal-header">
                                <h5 class="modal-title" id="exampleModalLongTitle">UPDATE DELIVERY COMPANY</h5>
                            </div>
                            <div class="modal-body1 d-flex flex-column justify-content-between" >
                                <form @submit.prevent="handleUpdate">
                                    <div class="" >
                                        <div class="searchbyphone d-flex flex-row">
                                            <div class="infobox fieldOuter">
                                                <input 
                                                    type="text" 
                                                    autocomplete="off" 
                                                    placeholder="English Name"  
                                                    id="name_en" 
                                                    v-model="form.name_en"
                                                    ref="nameEnInput"
                                                >
                                                <label for="name_en">English Name</label>
                                            </div>
                                            <span 
                                                class="icon1 icon2" 
                                                @click="openKeypad('nameEnInput')"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                                </svg>
                                            </span>
                                        </div>
                                        <div class="searchbyphone d-flex flex-row">
                                            <div class="infobox fieldOuter">
                                                <input 
                                                    type="text" 
                                                    autocomplete="off" 
                                                    placeholder="Arabic Name"  
                                                    id="name_ar" 
                                                    v-model="form.name_ar"
                                                    ref="nameArInput"
                                                >
                                                <label for="name_ar">Arabic Name</label>
                                            </div>
                                            <span 
                                                class="icon1 icon2" 
                                                @click="openKeypad('nameArInput')"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                                </svg>
                                            </span>
                                        </div>
                                        <div class="searchbyphone d-flex flex-row">
                                            <div class="infobox fieldOuter">
                                                <select 
                                                    id="is_active" 
                                                    v-model="form.is_active"
                                                    class="form-select"
                                                >
                                                    <option :value="true">Active</option>
                                                    <option :value="false">Inactive</option>
                                                </select>
                                                <label for="is_active">Status</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="buttons d-flex flex-row justify-content-end">
                                        <div class="cancle" @click="cancelForm"> 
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
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="home_body d-flex flex-column justify-content-between">
        <div class="txtfooter d-flex flex-row justify-content-center align-items-center">
          Powered By: UNiFi Middle East
        </div>
      </div>
      <Keypad ref="keypad" />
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
                name_en: '',
                name_ar: '',
                branchId: localStorage.getItem('branchId') || 1,
                is_active: true
            },
            currentDate: '',
            currentTime: '',
            keypadModal: null,
            companyId: null,
            token: null
        };
    },
    mounted() {
        this.token = localStorage.getItem('authToken');
        this.companyId = this.$route.params.id;
        this.updateDateTime();
        this.startDateTimeUpdate();
        this.fetchDeliveryCompany();
        this.$nextTick(() => {
            const modalElement = this.$refs.keypad?.$el;
            if (modalElement) {
                this.keypadModal = new Modal(modalElement);
            }
        });
    },
    methods: {
        updateDateTime() {
            const now = new Date();
            this.currentDate = now.toLocaleDateString('en-GB', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
            });
            this.currentTime = now.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true,
            });
        },
        startDateTimeUpdate() {
            setInterval(() => {
                this.updateDateTime();
            }, 1000);
        },
        async fetchDeliveryCompany() {
            try {
                const response = await fetch(`${this.$BASE_API_URL}/api/delivery_companies/${this.companyId}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.token}`,
                    },
                });

                if (!response.ok) {
                    throw new Error('Failed to fetch delivery company data');
                }

                const { data } = await response.json();
                this.form.name_en = data.name_en;
                this.form.name_ar = data.name_ar;
                this.form.is_active = data.is_active;
                this.form.branchId = data.branchId;
            } catch (error) {
                console.error('Error fetching delivery company:', error);
                alert('Failed to load delivery company details. Please try again.');
            }
        },
        openKeypad(inputRef) {
            this.$refs.keypad.setTargetInput(this.$refs[inputRef]);
            this.keypadModal.show();
        },
        cancelForm() {
            this.$router.push('/delivery_companies');
        },
        async handleUpdate() {
            try {
                const response = await fetch(`${this.$BASE_API_URL}/api/delivery_companies/${this.companyId}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.token}`,
                    },
                    body: JSON.stringify(this.form)
                });

                const data = await response.json();

                if (response.ok) {
                    alert('Delivery company updated successfully!');
                    this.$router.push('/delivery_companies');
                } else {
                    alert('Update failed: ' + (data.message || 'Unknown error'));
                }
            } catch (error) {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            }
        },
        clearForm() {
            this.form = {
                name_en: '',
                name_ar: '',
                branchId: localStorage.getItem('branchId') || 1,
                is_active: true
            };
        }
    }
};
</script>

<style scoped>
.class-1 {
    font-family: 'Poppins', sans-serif;
}

.logo_icon {
    width: 100px;
    height: auto;
}

.container {
    max-width: 800px;
    margin: 0 auto;
}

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

.txtfooter {
    margin-top: 2rem;
}
</style>