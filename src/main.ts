import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import './css/app.scss';
import setupAxios from './boot/axios';
import registerAuthRouterGuard from './boot/auth';

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);
setupAxios(app, router, pinia);
registerAuthRouterGuard(router);

app.mount('#app');
