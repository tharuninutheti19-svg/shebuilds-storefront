import ProductCard from './ProductCard';

export default function ProductList({ products }) {
  if (!products.length) return <p className="status">No products match your search.</p>;
  return <div className="grid">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>;
}
