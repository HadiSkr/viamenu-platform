<template>
    <div class="header">
      <img src="@/assets/viaRetail_logo.png" alt="Logo" class="logo" />
      <h1>{{ title }}</h1>
    </div>
  </template>
  
  <script>
  export default {
    name: 'AppHeader',
    props: {
      title: {
        type: String,
        required: true
      }
    }
  };
  </script>
  
  <style scoped>
  .header {
    background-color: #333;
    color: white;
    padding: 10px;
    display: flex;
    align-items: center;
  }
  
  .header h1 {
    margin: 0;
    margin-left: 10px;
  }
  .logo {
  width: 40px; 
  height: auto;
  background-color: white;
  border-radius: 5px;
}
  </style>