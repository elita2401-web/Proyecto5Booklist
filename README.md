# 🛍️ Vue Product Showcase

Aplicación SPA desarrollada con Vue.js que permite visualizar un catálogo de productos consumidos desde una API externa, aplicar filtros por categoría y mostrar información de manera dinámica.

---

## 🚀 Tecnologías utilizadas

- Vue 3
- Vuex (gestión de estado)
- Axios (consumo de API)
- Element Plus (librería UI)
- Jest (pruebas unitarias)
- Cypress (pruebas end-to-end)

---

## 🌐 Fuente de datos

Se utiliza una API pública para obtener los productos:

https://dummyjson.com/products

---

## ⚙️ Instalación y ejecución

1. Clonar repositorio:
```bash
git clone <TU_LINK_GITHUB>
Ingresar al proyecto:
cd product-showcase
Instalar dependencias:
npm install
Ejecutar servidor:
npm run serve
Abrir en navegador:
http://localhost:8080
🧪 Pruebas
Unitarias (Jest)
npx jest
End-to-End (Cypress)
npx cypress open
🎯 Funcionalidades
Visualización de productos desde API
Filtro por categoría
Gestión de estado global con Vuex
Manejo de estados: loading, error y empty
Interfaz moderna con Element Plus
Diseño responsive tipo catálogo
🎨 Decisiones técnicas
Se utilizó Vuex para centralizar el estado y facilitar la escalabilidad.
Se eligió Element Plus por su compatibilidad con Vue 3 y facilidad de integración.
Se utilizó una API externa para simular un entorno real de consumo de datos.
Se implementaron pruebas con Jest y Cypress para asegurar la calidad del sistema.
📸 Evidencias

Se incluyen capturas de:

Ejecución de pruebas unitarias
Ejecución de pruebas end-to-end
Interfaz final de la aplicación
👩‍💻 Autor

Proyecto desarrollado como parte del módulo de Desarrollo de Aplicaciones Front-End con Vue.
