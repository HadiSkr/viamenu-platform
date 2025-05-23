<template>
    <transition name="fade">
      <div v-if="isLoading" class="global-loader">
        <div class="loader-content">
          <div class="spinner"></div>
          <div class="text">Loading...</div>
        </div>
      </div>
    </transition>
  </template>
  
  <script>
  import { computed } from 'vue'
  import { useStore } from 'vuex'
  
  export default {
    setup() {
      const store = useStore()
      const isLoading = computed(() => store.state.loading.isLoading)
      
      return { isLoading }
    }
  }
  </script>