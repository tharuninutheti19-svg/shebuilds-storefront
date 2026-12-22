# Basket & Co. (React E-Commerce Storefront)

## Features
Product list from Fake Store API, search, category filter, price sorting, product details, cart with quantities and totals saved in LocalStorage, loading and error states, 404 page, responsive design.

## Technologies
React, Vite, JavaScript, CSS, React Router DOM, Context API, Fetch API, LocalStorage.

## Run
    npm install
    npm run dev
Open http://localhost:5173. Production build: `npm run build`.

## Screenshots
_Add Home, Details, Cart and mobile screenshots here._

## Live demo
_Add your Netlify or Vercel URL here._
Netlify: build command `npm run build`, publish folder `dist`. Vercel: import the repo (Vite preset).

## AI usage acknowledgement
An AI assistant (Claude) generated the initial code and README. _Describe what you reviewed, tested and changed._

## Commit plan
1. Set up Vite project and .gitignore
2. Add routing and page shells
3. Add API service
4. Add useFetch, Loading and ErrorMessage
5. Add product list and cards
6. Add search
7. Add category filter and sorting
8. Add product details page
9. Add cart context with LocalStorage
10. Add cart page and summary
11. Add responsive styles
12. Add README and deployment config

## How it works
- `services/api.js`: all API calls with async/await.
- `hooks/useFetch.js`: loading, error and retry logic.
- `context/CartContext.jsx`: shared cart state, saved on every change.
- `pages/Home.jsx`: search and sort are calculated from fetched data; category uses the API endpoint.
