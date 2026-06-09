# Mini Store 🎌

Botiga online de figures d'anime creada amb React, Vite i React Router.

## Tecnologies utilitzades

- React
- Vite
- React Router DOM
- Vitest
- Testing Library

## Instal·lació

Clona el repositori i instal·la les dependències:

    git clone <URL_DEL_REPOSITORI>
    cd mini-store-frontend
    npm install

## Execució en desenvolupament

    npm run dev

## Executar els tests

    npm run test

## Estructura del projecte

    src/
    ├── components/
    │   ├── Header.jsx
    │   ├── Footer.jsx
    │   ├── ProductCard.jsx
    │   └── Seo.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── Products.jsx
    │   ├── ProductDetail.jsx
    │   ├── Contact.jsx
    │   └── NotFound.jsx
    ├── data/
    │   └── products.js
    └── tests/
        ├── Products.test.jsx
        └── Contact.test.jsx

## Pàgines

- **Inici** — Presentació de la botiga
- **Productes** — Catàleg amb les 6 figures
- **Detall** — Informació completa de cada figura
- **Contacte** — Formulari validat
- **404** — Pàgina no trobada