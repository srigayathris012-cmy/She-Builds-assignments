# Shoply Storefront

Shoply is a beginner-friendly React shopping site. It gets products from the Fake Store API and lets visitors search, filter, view details, and manage a shopping bag.

## Features

- Product list loaded from the API, with loading and error messages
- Search by product title, category filter, and price sorting
- Product detail page and a not-found page
- Shopping bag with add, remove, increase, and decrease controls
- Cart count in the header and cart saved in browser local storage
- Layout adjusts for phones, tablets, and computers

## How the code is organized

- `src/App.jsx` contains the pages and API loading code.
- `src/CartContext.jsx` holds shared cart state and saves it to local storage.
- `src/components/Header.jsx` is the navigation bar and live cart count.
- `src/components/ProductCard.jsx` displays one product and its add button.
- `src/styles.css` contains the page appearance and mobile layout rules.

React state stores values that change, such as the search text and cart. `useEffect` loads data from the API. React Router shows the right page for each URL. Context lets the header and pages use the same cart.

## Run on your computer

Install Node.js, then open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Vite prints a local address to open in your browser. Stop the server with `Ctrl+C`.

To make a production build, run `npm run build`. Vite puts the finished site in `dist`.

## API

Products and categories come from [Fake Store API](https://fakestoreapi.com/). The cart stays in this browser; it is not sent to the API.

## Deployment and screenshots

Deploy with Vercel or Netlify using `npm run build` as the build command and `dist` as the output folder. Add desktop and mobile screenshots here after deployment, then add the live site link.

## AI use

AI assistance helped scaffold the project, write and simplify the React and CSS, and draft this README. Read through each component and practice explaining it before presenting the project.
