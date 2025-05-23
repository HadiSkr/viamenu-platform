<template>
    <div>
    <AppHeader />
  <div class="color-picker-container">
    <label for="color-picker">Select Background Color:</label>
    <input 
      type="color" 
      id="color-picker" 
      v-model="selectedColor" 
      @input="updateColorPreview"
    >
    <div class="color-preview" :style="{ backgroundColor: selectedColor }"></div>
    <button @click="updateBackgroundColor" :disabled="isUpdating">
      {{ isUpdating ? 'Updating...' : 'Update Color' }}
    </button>
    <p v-if="message" :class="['message', messageType]">{{ message }}</p>
  </div>
    </div>
</template>

<script>

export default {
  name: 'ColorPickerComponent',
  data() {
    return {
      selectedColor: '#FFFFFF', 
      isUpdating: false,
      message: '',
      messageType: '', 
      appId: null
    };
  },
  mounted() {
    this.getAppIdFromStorage();
    this.fetchCurrentColor();
    // this.fetchCurrentColor(); 
  },
  methods: {
    getAppIdFromStorage() {
      this.appId = localStorage.getItem('appId');
      if (!this.appId) {
        this.showMessage('App ID not found in localStorage', 'error');
      }
    },
    
    async fetchCurrentColor() {
      if (!this.appId) return;
      
      this.isLoading = true;
      this.$root.isLoading = true; 
      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch(`${this.$BASE_API_URL}/api/apps/${this.appId}/get-background-color`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        if (data.data?.backgrond_color) {
          this.selectedColor = data.data.backgrond_color;
        }
      } catch (error) {
        console.error('Error fetching current color:', error);
        this.showMessage('Failed to load current color', 'error');
      } finally {
        this.isLoading = false;
        this.$root.isLoading = false;

      }
    },
    updateColorPreview() {
      // This is handled automatically by v-model
    },
    async updateBackgroundColor() {
  if (!this.appId) {
    this.showMessage('App ID is missing', 'error');
    return;
  }

  this.isUpdating = true;
  this.message = '';
  const token = localStorage.getItem('authToken');
  console.log(token);

  try {
    const response = await fetch(`${this.$BASE_API_URL}/api/apps/${this.appId}/update-background-color`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        backgrond_color: this.selectedColor
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const successMessage = data.message || 'Background color updated successfully!';
    this.showMessage(successMessage, 'success');
    this.$globalAppSettings.backgroundColor = this.selectedColor;
    window.__globalAppSettings.backgroundColor = this.selectedColor;
    localStorage.setItem('appBackgroundColor', this.selectedColor);
    
    if (data.backgrond_color) {
      this.selectedColor = data.backgrond_color;
    }
    
  } catch (error) {
    console.error('Error updating color:', error);
    let errorMsg = 'Failed to update color';
    
    if (error.response) {
      errorMsg = error.response.data?.message || 
                 error.response.data?.error || 
                 error.response.statusText;
    } else if (error.message) {
      errorMsg = error.message;
    }
    
    this.showMessage(errorMsg, 'error');
  } finally {
    this.isUpdating = false;
  }
},
    showMessage(msg, type) {
      this.message = msg;
      this.messageType = type;
      setTimeout(() => {
        this.message = '';
        this.messageType = '';
      }, 5000);
    },
    
  }
};
</script>

<style scoped>
.color-picker-container {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  text-align: center;
  min-width: 300px;
}

label {
  display: block;
  margin-bottom: 15px;
  font-weight: bold;
  font-size: 1.1rem;
}

input[type="color"] {
  width: 80px;
  height: 80px;
  margin: 0 auto 15px;
  display: block;
  border: 2px solid #ddd;
  border-radius: 8px;
  cursor: pointer;
}

.color-preview {
  display: block;
  width: 100px;
  height: 100px;
  border: 2px solid #ccc;
  border-radius: 8px;
  margin: 0 auto 20px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

button {
  padding: 10px 25px;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
  margin-top: 10px;
}

button:hover {
  background-color: #45a049;
}

button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.message {
  margin-top: 15px;
  padding: 10px;
  border-radius: 4px;
}

.message.success {
  background-color: #dff0d8;
  color: #3c763d;
}

.message.error {
  background-color: #f2dede;
  color: #a94442;
}
</style>