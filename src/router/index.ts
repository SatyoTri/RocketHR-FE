import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from "vue-router";

import routes from "./routes";

const history =
  import.meta.env.SSR
    ? createMemoryHistory()
    : import.meta.env.VITE_ROUTER_MODE === "history"
      ? createWebHistory(import.meta.env.BASE_URL)
      : createWebHashHistory(import.meta.env.BASE_URL);

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;