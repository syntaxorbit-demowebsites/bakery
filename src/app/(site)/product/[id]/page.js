import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductGallery from '@/components/ProductGallery';
import ProductGrid from '@/components/ProductGrid';
import AddToCart from '@/components/AddToCart';
import { getAllProducts, getProductById, formatPrice, LOW_STOCK_THRESHOLD } from '@/lib/products';

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }) {
  const p = getProductById(params.id);
  if (!p) return { title: 'Not found — Honeycrumb' };
  return {
    title: `${p.name} — Honeycrumb Bakery`,
    description: p.description.slice(0, 150),
  };
}

export default function ProductDetail({ params }) {
  const product = getProductById(params.id);
  if (!product) notFound();

  const all = getAllProducts();
  const related = all
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const stockClass = product.stock === 0 ? 'out' : product.stock <= LOW_STOCK_THRESHOLD ? 'low' : '';
  const stockLabel =
    product.stock === 0 ? 'Sold out today — back tomorrow morning' :
    product.stock <= LOW_STOCK_THRESHOLD ? `Only ${product.stock} left in the case` :
    `${product.stock} in stock`;

  return (
    <>
      <section className="container">
        <div style={{ padding: '20px 0', fontSize: '0.92rem', color: 'var(--ink-soft)' }}>
          <Link href="/">Home</Link> &nbsp;/&nbsp;
          <Link href="/shop/">Shop</Link> &nbsp;/&nbsp;
          <Link href={`/shop/?category=${encodeURIComponent(product.category)}`}>{product.category}</Link> &nbsp;/&nbsp;
          <span style={{ color: 'var(--ink)' }}>{product.name}</span>
        </div>

        <div className="product-page">
          <ProductGallery images={product.images?.length ? product.images : [product.image]} name={product.name} price={product.price} />

          <div className="product-meta">
            <span className="section-eyebrow">{product.category}</span>
            <h1>{product.name}</h1>
            <div className="price">{formatPrice(product.price)}</div>
            <p className="description">{product.description}</p>

            {product.tags?.length > 0 && (
              <div className="tag-row">
                {product.tags.map((t) => <span key={t} className="tag">#{t}</span>)}
              </div>
            )}

            <div className={`stock-dot ${stockClass}`} style={{ marginBottom: 20 }}>{stockLabel}</div>

            <AddToCart product={product} />

            <div className="feature-strip" style={{ marginTop: 32, gridTemplateColumns: 'repeat(2, 1fr)' }}>
              <div className="feature" style={{ background: 'var(--cream-card)', padding: 16 }}>
                <h4>🚲 Same-day delivery</h4>
                <p>Order before 10 AM</p>
              </div>
              <div className="feature" style={{ background: 'var(--cream-card)', padding: 16 }}>
                <h4>📦 Boxed with care</h4>
                <p>Recyclable kraft packaging</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">You might also love</span>
              <h2 className="section-title">More from the {product.category} case</h2>
            </div>
            <Link href={`/shop/?category=${encodeURIComponent(product.category)}`} className="btn btn-outline">Browse all →</Link>
          </div>
          <ProductGrid products={related} />
        </section>
      )}
    </>
  );
}
