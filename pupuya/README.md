# Sub-sitio `/pupuya` (`ovandocid.com/pupuya`)

Coloca aquí los archivos del sitio web de **Pupuya** (ya sea un proyecto React/Vite con su `package.json` o un sitio HTML/CSS/JS estático con `index.html`).

El workflow automático de GitHub Actions (`.github/workflows/deploy.yml` en la raíz del repositorio):
1. Compila la web corporativa de **OVANDO CID** en la raíz (`https://ovandocid.com/`).
2. Detecta automáticamente esta carpeta `pupuya/`, la compila con `--base=/pupuya/` (si usa Vite) o la copia directamente (si es HTML estático), y la publica en **`https://ovandocid.com/pupuya/`**.

> **Nota para Vite / React Router:** Si el proyecto de Pupuya utiliza rutas absolutas a imágenes en `public/` (por ejemplo `/images/foto.jpg`), asegúrate de usar rutas relativas (`./images/foto.jpg` o `import.meta.env.BASE_URL + 'images/foto.jpg'`) y configurar `base: '/pupuya/'` en `pupuya/vite.config.js`.
