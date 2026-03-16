<template>
  <div class="libro">
    <h3>Título: {{ titulo }}</h3>
    <p>Autor: {{ autor }}</p>
    <p>Categoría: {{ categoria }}</p>
  </div>
</template>

<script>
export default {
  name: "LibroItem",

  props: {
    titulo: String,
    autor: String,
    categoria: String
  }
};
</script>

<style>
.libro {
  border: 1px solid #ccc;
  padding: 10px;
  margin: 10px;
}
</style>