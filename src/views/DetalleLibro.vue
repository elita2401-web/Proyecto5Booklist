<template>

  <div>

    <h2>Detalle del libro</h2>

    <hr>

    <div v-if="libro">

      <p><strong>Título:</strong> {{ libro.titulo }}</p>

      <p><strong>Autor:</strong> {{ libro.autor }}</p>

      <p><strong>Categoría:</strong> {{ libro.categoria }}</p>

      <p><strong>Descripción:</strong> {{ libro.descripcion }}</p>

    </div>

    <div v-else>

      <p>Libro no encontrado</p>

    </div>

  </div>

</template>

<script>

export default {

  name: "DetalleLibro",

  props: ["id"],

  data() {

    return {

      libros: [
        {
          titulo: "Cien años de soledad",
          autor: "Gabriel García Márquez",
          categoria: "Novela",
          descripcion: "Una historia llena de personajes inolvidables donde lo cotidiano se mezcla con lo mágico. A través de la familia Buendía, el libro te sumerge en el fascinante mundo de Macondo."
        },
        {
          titulo: "El Señor de los Anillos",
          autor: "J. R. R. Tolkien",
          categoria: "Fantasía",
          descripcion: "Una aventura épica donde un grupo de compañeros debe destruir un anillo muy poderoso antes de que caiga en manos equivocadas. Es una historia de valentía, amistad y grandes desafíos."
        },
        {
          titulo: "El principito",
          autor: "Antoine de Saint-Exupéry",
          categoria: "Fábula",
          descripcion: "Un relato breve y muy especial que invita a mirar la vida con más curiosidad y sensibilidad. A través del viaje de un pequeño príncipe, el libro deja mensajes profundos sobre la amistad y lo esencial."
        }
      ]

    };

  },

  computed: {

    libro() {
      return this.libros[this.id];
    }

  }

};

</script>

<style scoped>

h2 {
  margin-bottom: 20px;
}

p {
  margin: 6px 0;
}

</style>