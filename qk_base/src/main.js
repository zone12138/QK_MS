import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { registerMicroApps, start } from 'qiankun';

// 创建Vue应用实例
const app = createApp(App);
app.use(router);
app.mount("#app");

// 注册微应用
registerMicroApps([
  {
    name: 'subapp-a',
    entry: '/subapp-a-resource/',
    container: '#subapp-viewport',
    activeRule: '/subapp-a',
  },
  {
    name: 'subapp-b',
    entry: '/subapp-b-resource/',
    container: '#subapp-viewport',
    activeRule: '/subapp-b',
  },
  {
    name: 'subapp-c',
    entry: '/subapp-c-resource/',
    container: '#subapp-viewport',
    activeRule: '/subapp-c',
  },
]);

// 启动qiankun
start({
  sandbox: {
    experimentalStyleIsolation: true
  }
});
