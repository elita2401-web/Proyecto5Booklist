<template>
  <el-card class="card">
    <h3>{{ nombre }}</h3>
    <p class="precio">Precio: ${{ precio }}</p>

    <el-button type="primary" size="small">
      Ver detalle
    </el-button>
  </el-card>
</template>

<script>
export default {
  name: "ProductCard",
  props: {
    nombre: String,
    precio: Number
  }
}
</script>

<style scoped>
.card {
  margin: 15px;
  text-align: center;
  border-radius: 12px;
  transition: transform 0.2s, box-shadow 0.2s;
  background: linear-gradient(135deg, #ffffff, #f0f7ff);
}

/* efecto hover */
.card:hover {
  transform: translateY(-5px);
  box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.15);
}

.precio {
  color: #409EFF;
  font-weight: bold;
  margin: 10px 0;
}
</style>