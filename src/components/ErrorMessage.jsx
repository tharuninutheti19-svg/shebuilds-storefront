export default function ErrorMessage({ onRetry }) {
  return (
    <div className="status" role="alert">
      <p>We couldn’t load this. Check your connection and try again.</p>
      <button onClick={onRetry}>Try again</button>
    </div>
  );
}
