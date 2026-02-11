const { defineConfig } = require("@vue/cli-service");
module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: '/subapp-c/',
  devServer: {
    port: 8603,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': '*',
      'Access-Control-Allow-Headers': '*'
    }
  },
  configureWebpack: {
    output: {
      library: 'subapp-c',
      libraryTarget: 'umd',
      jsonpFunction: `webpackJsonp_subapp_c`
    }
  }
});
