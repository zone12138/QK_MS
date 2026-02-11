import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

let app = null;

function render(props = {}) {
  const { container } = props;
  app = createApp(App);
  app.use(router);
  app.mount(container ? container.querySelector('#app') : '#app');
}

// 独立运行时
if (!window.__POWERED_BY_QIANKUN__) {
  render();
} else {
  // eslint-disable-next-line no-undef
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__;
}

// qiankun生命周期钩子
export async function bootstrap() {
  // console.log('subapp-a bootstraped');
}

export async function mount(props) {
  // console.log('subapp-a mount props', props);
  render(props);
}

export async function unmount() {
  // console.log('subapp-a unmount');
  app.unmount();
  app = null;
}
