import { createStore } from "vuex";
import axios from "axios";

export default createStore({
  state: {
    productos: [],
    loading: false,
    error: false,
    categoriaSeleccionada: ""
  },

  mutations: {
    SET_PRODUCTOS(state, productos) {
      state.productos = productos;
    },
    SET_LOADING(state, valor) {
      state.loading = valor;
    },
    SET_ERROR(state, valor) {
      state.error = valor;
    },
    SET_CATEGORIA(state, categoria) {
      state.categoriaSeleccionada = categoria;
    }
  },

  actions: {
    async obtenerProductos({ commit }) {
      commit("SET_LOADING", true);
      commit("SET_ERROR", false);

      try {
        const response = await axios.get("https://dummyjson.com/products");
        commit("SET_PRODUCTOS", response.data.products);
      } catch (error) {
        console.error("Error al obtener productos:", error);
        commit("SET_ERROR", true);
      } finally {
        commit("SET_LOADING", false);
      }
    }
  },

  getters: {
    productosFiltrados(state) {
      if (!state.categoriaSeleccionada) {
        return state.productos;
      }

      return state.productos.filter(
        producto => producto.category === state.categoriaSeleccionada
      );
    }
  }
});