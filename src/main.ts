import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import 'bulma/css/bulma.css';
import './css/main.scss';
import './css/app.scss';
import setupAxios from './boot/axios';
import registerAuthRouterGuard from './boot/auth';
import { vPermission } from './directives/permission';
import '@fortawesome/fontawesome-free/css/all.min.css';

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);
app.directive('permission', vPermission);
setupAxios(app, router, pinia);
registerAuthRouterGuard(router);

app.mount('#app');
