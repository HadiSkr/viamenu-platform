<template>
    <div>
        <app-header />
    <div id="driver" >
        <div class="modal-dialog" role="document">
            <div class="modal-content" >
                <div style="padding: 20px;margin: 25px; background-color: rgba(82, 65, 76, 1); border-radius: 5px;height: 100%;">
                    <div class="modal-header">
                        <h5 class="modal-title" id="exampleModalLongTitle">NEW DRIVER</h5>
                    </div>
                    <div class="modal-body1 d-flex flex-column justify-content-between" >
                        <form @submit.prevent="handleRegister">
                            <div class="" >
                                <div class="searchbyphone d-flex flex-row">
                                    <div class="infobox fieldOuter">
                                        <input 
                                            type="text" 
                                            autocomplete="off" 
                                            placeholder="Driver Name"  
                                            id="name" 
                                            v-model="form.name"
                                            ref="nameInput"
                                        >
                                        <label for="name">Driver Name</label>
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
                                            id="carNumber" 
                                            v-model="form.carNumber"
                                            ref="carNumberInput"
                                        >
                                        <label for="carNumber">Car Number</label>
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
                                            id="isSuspend" 
                                            v-model="form.isSuspend"
                                            class="form-select"
                                        >
                                            <option :value="false">Active</option>
                                            <option :value="true">Suspended</option>
                                        </select>
                                        <label for="isSuspend">Status</label>
                                    </div>
                                </div>
                            </div>
                            <div class="buttons d-flex flex-row justify-content-end">
                                <div class="cancle" @click="cancelForm"> 
                                    <span>cancel</span>
                                </div>
                                <div class="submit" @click="handleRegister()"> 
                                    <span>submit</span>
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
            currentInput: null,
            keypadModal: null,
            numberModal: null
        };
    },
    mounted() {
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
        cancelForm() {
            this.$router.push('/drivers');
        },
        async handleRegister() {
            try {
                const token = localStorage.getItem('authToken');
                const response = await fetch(`${this.$BASE_API_URL}/api/drivers`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                    body: JSON.stringify(this.form)
                });

                const data = await response.json();

                if (response.ok) {
                    this.$toast.success('Driver added successfully!');
                    this.$router.push('/drivers');
                } else {
                    this.$toast.error('Failed to add driver: ' + (data.message || 'Unknown error'));
                }
            } catch (error) {
                console.error('Error:', error);
                this.$toast.error('An error occurred. Please try again.');
            }
        },
        clearForm() {
            this.form = {
                branchId: localStorage.getItem('branchId') || 1,
                name: '',
                carNumber: '',
                isSuspend: false
            };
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