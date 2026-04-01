import { mount } from "@vue/test-utils";
import ProductCard from "../../components/ProductCard.vue";

describe("ProductCard.vue", () => {
  it("renderiza correctamente nombre y precio", () => {
    const wrapper = mount(ProductCard, {
      props: {
        nombre: "Producto de prueba",
        precio: 1000
      }
    });

    expect(wrapper.text()).toContain("Producto de prueba");
    expect(wrapper.text()).toContain("1000");
  });
});