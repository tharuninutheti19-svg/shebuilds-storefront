export default function SearchBar({ value, onChange }) {
  return <input type="search" aria-label="Search products" placeholder="Search products" value={value} onChange={(e) => onChange(e.target.value)} />;
}
