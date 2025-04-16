const { defineConfig } = require('@vue/cli-service');

module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: '/viamenu/',  
  devServer: {
    historyApiFallback: true,
    proxy: {
      '/api': {
        target: 'https://viamenu1.via-app.ca',  
        changeOrigin: true,                    
        secure: false,                         
        pathRewrite: {
          '^/api': ''                          
        }
      }
    }
  }
});