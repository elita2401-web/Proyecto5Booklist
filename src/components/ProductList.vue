<template>
  <div>
    <h2>Lista de productos</h2>

    <!-- FILTRO -->
    <div style="margin-bottom: 20px;">
      <label style="margin-right: 10px;">Filtrar por categoría: </label>

      <el-select
        placeholder="Selecciona categoría"
        :model-value="categoriaSeleccionada"
        @change="SET_CATEGORIA"
        style="width: 250px"
      >
        <el-option label="Todas" value="" />
        <el-option label="Beauty" value="beauty" />
        <el-option label="Perfumes" value="fragrances" />
        <el-option label="Muebles" value="furniture" />
        <el-option label="Alimentos" value="groceries" />
      </el-select>
    </div>

    <!-- LOADING -->
    <p v-if="loading">Cargando productos...</p>

    <!-- ERROR -->
    <p v-else-if="error">Error al cargar productos</p>

    <!-- EMPTY -->
    <p v-else-if="productosFiltrados.length === 0">
      No hay productos disponibles
    </p>

    <!-- PRODUCTOS EN GRID -->
    <div v-else class="grid">
      <ProductCard
        v-for="(producto, index) in productosFiltrados"
        :key="index"
        :nombre="producto.title"
        :precio="producto.price"
      />
    </div>
  </div>
</template>

<script>
import { mapState, mapActions, mapGetters, mapMutations } from "vuex";
import ProductCard from "./ProductCard.vue";

export default {
  name: "ProductList",
  components: {
    ProductCard
  },

  computed: {
    ...mapState(["loading", "error", "categoriaSeleccionada"]),
    ...mapGetters(["productosFiltrados"])
  },

  methods: {
    ...mapActions(["obtenerProductos"]),
    ...mapMutations(["SET_CATEGORIA"])
  },

  mounted() {
    this.obtenerProductos();
  }
};
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}
</style>