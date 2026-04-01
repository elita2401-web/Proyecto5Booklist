import { mount } from "@vue/test-utils";
import ProductList from "../../components/ProductList.vue";
import { createStore } from "vuex";

describe("ProductList.vue", () => {
  it("muestra mensaje de error cuando falla la API", () => {
    const store = createStore({
      state: {
        productos: [],
        loading: false,
        error: true,
        categoriaSeleccionada: ""
      },
      getters: {
        productosFiltrados: () => []
      }
    });

    const wrapper = mount(ProductList, {
      global: {
        plugins: [store]
      }
    });

    expect(wrapper.text()).toContain("Error al cargar productos");
  });
});