import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import { getProducts, getCategories } from '../services/api';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import SortDropdown from '../components/SortDropdown';
import ProductList from '../components/ProductList';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

export default function Home() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');
  const products = useFetch(() => getProducts(category), category);
  const categories = useFetch(getCategories, 'categories');

  // filter() makes a copy, so sorting never changes the fetched data
  const visible = (products.data || []).filter((p) => p.title.toLowerCase().includes(search.trim().toLowerCase()));
  if (sort) visible.sort((a, b) => (sort === 'asc' ? a.price - b.price : b.price - a.price));

  const retry = () => { products.retry(); categories.retry(); };

  return (
    <>
      <section className="hero"><h1>Everyday finds, one basket.</h1></section>
      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter categories={categories.data || []} value={category} onChange={setCategory} />
        <SortDropdown value={sort} onChange={setSort} />
      </div>
      {products.loading ? <Loading />
        : products.error ? <ErrorMessage onRetry={retry} />
        : <ProductList products={visible} />}
    </>
  );
}
