const { defineConfig } = require('@vue/cli-service');

module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: '/viamenu/',  
  devServer: {
    historyApiFallback: true,
    proxy: {
      '/api': {
        target: 'https://ver2.viamenus.com',  
        changeOrigin: true,                    
        secure: false,                         
        pathRewrite: {
          '^/api': ''                          
        }
      }
    }
  }
});