import "./assets/main.css";

import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";
import api from "./services/api";

const app = createApp(App);

// 🔐 Ambil token dari localStorage
const token = localStorage.getItem("token");

if (token) {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

app.use(createPinia());
app.use(router);
app.mount("#app");
