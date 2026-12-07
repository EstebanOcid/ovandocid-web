# OVANDO CID — Sitio Web Corporativo (Brand House)

Sitio web corporativo de **Casa Ovando Cid**, casa productora chilena de licores de autor, destilados de pequeño lote y cervezas de guarda.

## Tecnologías

- **React 19 + Vite**
- **Tailwind CSS 3**
- Arquitectura modular y escalable de datos:
  - `src/data/brands.js`: Portafolio centralizado de marcas (*Pupuya*, *White Dog*, *Noctua*, *Línea Cervecera*).
  - `src/data/storeLocations.js`: Directorio centralizado de puntos de venta conectado a **Google Maps**.

## Desarrollo Local

```bash
npm install
npm run dev
```

## Compilación a Producción

```bash
npm run build
```

## Integración de Sub-sitio `/pupuya`

El workflow `.github/workflows/deploy.yml` está preparado para publicar este sitio en la raíz del dominio (`/`) y soportar la publicación de la web de **Pupuya** bajo la ruta `/pupuya` (`ovandocid.com/pupuya`).
