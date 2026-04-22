import ProductCard from '@/components/ProductCard';

export default function ProductGrid({ products }) {
  if (!products?.length) {
    return (
      <div className="empty">
        <h3>Nothing in the case yet</h3>
        <p>Try a different category or check back tomorrow morning.</p>
      </div>
    );
  }
  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
