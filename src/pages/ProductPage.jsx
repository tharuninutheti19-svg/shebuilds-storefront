import { Link, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { getProduct } from '../services/api';
import ProductDetails from '../components/ProductDetails';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

export default function ProductPage() {
  const { id } = useParams();
  const { data, loading, error, retry } = useFetch(() => getProduct(id), id);
  return (
    <>
      <Link to="/">Back to products</Link>
      {loading ? <Loading /> : error ? <ErrorMessage onRetry={retry} /> : <ProductDetails key={data.id} product={data} />}
    </>
  );
}
