const { defineConfig } = require("@vue/cli-service");
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    port: 8600,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': '*',
      'Access-Control-Allow-Headers': '*'
    },
    proxy: {
      '/subapp-a-resource': {
        target: 'http://localhost:8601',
        changeOrigin: true,
      },
      '/subapp-b-resource': {
        target: 'http://localhost:8602',
        changeOrigin: true,
      },
      '/subapp-c-resource': {
        target: 'http://localhost:8603',
        changeOrigin: true,
      }
    }
  }
});
