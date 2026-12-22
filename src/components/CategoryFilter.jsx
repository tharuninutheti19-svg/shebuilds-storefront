export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <select aria-label="Category" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">All categories</option>
      {categories.map((name) => <option key={name} value={name}>{name}</option>)}
    </select>
  );
}
