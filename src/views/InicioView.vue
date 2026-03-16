<template>

  <div>

    <h2>Inicio</h2>

    <p>Hola {{ nombreUsuario }}</p>

    <hr>

    <p><strong>Contador:</strong> {{ contador }}</p>

    <button @click="incrementar">
      Incrementar
    </button>

    <hr>

    <p 
      @click.once="mostrarDescripcion"
      style="cursor:pointer; color:#42b983; font-weight:bold;"
    >
      ¿Qué es BookList?
    </p>

    <p v-if="descripcion">
      {{ descripcion }}
    </p>

    <hr>

    <p>
      Usa el menú superior para navegar hacia la lista de libros.
    </p>

  </div>

</template>

<script>

export default {

  name: "InicioView",

  data() {

    return {

      nombreUsuario: "Elizabeth",

      contador: 0,

      descripcion: ""

    };

  },

  methods: {

    incrementar() {
      this.contador++;
    },

    mostrarDescripcion() {
      this.descripcion = "BookList es una aplicación que permite gestionar un catálogo de libros de forma simple. Aquí puedes registrar nuevos títulos, explorar el listado disponible y revisar el detalle de cada obra.";
    }

  }

};

</script>

<style scoped>

h2 {
  margin-bottom: 10px;
}

button {
  margin: 10px 0;
}

</style>