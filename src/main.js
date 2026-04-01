import { createApp } from "vue";
import App from "./App.vue";
import store from "./store";

import ElementPlus from "element-plus";
import "element-plus/dist/index.css";

const app = createApp(App);

app.use(store);       // 👈 MUY IMPORTANTE
app.use(ElementPlus); // 👈 librería UI

app.mount("#app");
