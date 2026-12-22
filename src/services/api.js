const BASE_URL = 'https://fakestoreapi.com';

async function request(path) {
  const response = await fetch(BASE_URL + path);
  if (!response.ok) throw new Error('Request failed');
  // An unknown product id returns an empty body
  const text = await response.text();
  if (!text) throw new Error('Not found');
  return JSON.parse(text);
}

export const getProducts = (category) =>
  request(category ? `/products/category/${encodeURIComponent(category)}` : '/products');
export const getProduct = (id) => request(`/products/${id}`);
export const getCategories = () => request('/products/categories');
