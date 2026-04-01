<template>
  <div id="app">

    <AppHeader />

    <ProductList />

    <AppFooter />

  </div>
</template>

<script>
import AppHeader from "./components/AppHeader.vue";
import ProductList from "./components/ProductList.vue";
import AppFooter from "./components/AppFooter.vue";

export default {
  name: "App",
  components: {
    AppHeader,
    ProductList,
    AppFooter
  }
}
</script>

<style>
/* fondo general */
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: linear-gradient(180deg, #f5f7fa, #e4ecf7);
}

/* contenedor principal */
#app {
  text-align: center;
}
</style>