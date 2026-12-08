// O Vite transforma o JSX em JavaScript para o navegador.
const { defineConfig } = require("vite");

module.exports = defineConfig({
  root: "frontend",
  build: { outDir: "../dist", emptyOutDir: true }
});
