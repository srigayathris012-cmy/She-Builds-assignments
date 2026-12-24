import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return <article className="product-card">
    <Link className="product-image" to={`/product/${product.id}`}><img src={product.image} alt={product.title} loading="lazy" /></Link>
    <div className="product-info">
      <Link className="product-title" to={`/product/${product.id}`}>{product.title}</Link>
      <div className="product-meta"><strong>${product.price.toFixed(2)}</strong><span>★ {product.rating.rate}</span></div>
      <button className="add-button" onClick={() => addToCart(product)}>Add to bag <span>+</span></button>
    </div>
  </article>;
}
