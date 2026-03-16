<template>

  <div>

    <h2>Lista de libros</h2>

    <hr>

    <h3>Agregar nuevo libro</h3>

    <form @submit.prevent="agregarLibro">

      <div>
        <label>Título</label><br>
        <input
          type="text"
          v-model="nuevoLibro.titulo"
          @keyup.enter="agregarLibro"
        >
      </div>

      <br>

      <div>
        <label>Autor</label><br>
        <input
          type="text"
          v-model="nuevoLibro.autor"
        >
      </div>

      <br>

      <div>
        <label>Categoría</label><br>
        <select v-model="nuevoLibro.categoria">
          <option disabled value="">Seleccione una categoría</option>
          <option>Novela</option>
          <option>Distopía</option>
          <option>Fábula</option>
          <option>Ciencia ficción</option>
        </select>
      </div>

      <br>

      <div>
        <label>Descripción</label><br>
        <textarea v-model="nuevoLibro.descripcion"></textarea>
      </div>

      <br>

      <button type="submit">
        Agregar libro
      </button>

    </form>

    <hr>

    <h3>Vista previa del libro</h3>

    <p><strong>Título:</strong> {{ nuevoLibro.titulo }}</p>
    <p><strong>Autor:</strong> {{ nuevoLibro.autor }}</p>
    <p><strong>Categoría:</strong> {{ nuevoLibro.categoria }}</p>
    <p><strong>Descripción:</strong> {{ nuevoLibro.descripcion }}</p>

    <hr>

    <p v-if="libros.length === 0">
      No hay libros disponibles
    </p>

    <div v-show="libros.length > 0">

      <div v-for="(libro, index) in libros" :key="index">

        <router-link :to="'/libros/' + index">
          {{ libro.titulo }} - {{ libro.autor }}
        </router-link>

        <br>

        <button class="delete-btn" @click="eliminarLibro(index)">
          Eliminar libro
        </button>

        <br><br>

      </div>

    </div>

  </div>

</template>

<script>

export default {

  name: "ListaLibros",

  data() {

    return {

      libros: [
        {
          titulo: "Cien años de soledad",
          autor: "Gabriel García Márquez",
          categoria: "Novela",
          descripcion: ""
        },
        {
          titulo: "El Señor de los Anillos",
          autor: "J. R. R. Tolkien",
          categoria: "Fantasía",
          descripcion: ""
        },
        {
          titulo: "El principito",
          autor: "Antoine de Saint-Exupéry",
          categoria: "Fábula",
          descripcion: ""
        }
      ],

      nuevoLibro: {
        titulo: "",
        autor: "",
        categoria: "",
        descripcion: ""
      }

    };

  },

  methods: {

    agregarLibro() {

      if (
        this.nuevoLibro.titulo &&
        this.nuevoLibro.autor &&
        this.nuevoLibro.categoria
      ) {

        this.libros.push({
          titulo: this.nuevoLibro.titulo,
          autor: this.nuevoLibro.autor,
          categoria: this.nuevoLibro.categoria,
          descripcion: this.nuevoLibro.descripcion
        });

        this.nuevoLibro.titulo = "";
        this.nuevoLibro.autor = "";
        this.nuevoLibro.categoria = "";
        this.nuevoLibro.descripcion = "";

      }

    },

    eliminarLibro(index) {
      this.libros.splice(index, 1);
    }

  }

};

</script>

<style scoped>

h2 {
  margin-bottom: 20px;
}

form {
  margin-bottom: 20px;
}

button {
  margin-top: 5px;
}

</style>