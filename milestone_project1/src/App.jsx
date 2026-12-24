import { useEffect, useState } from 'react';
import { Link, Route, Routes, useParams } from 'react-router-dom';
import { CartProvider, useCart } from './CartContext';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import './styles.css';

const API_URL = 'https://fakestoreapi.com';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('featured');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load products and categories when the home page first appears.
  useEffect(() => {
    async function loadStoreData() {
      try {
        const [productResponse, categoryResponse] = await Promise.all([
          fetch(`${API_URL}/products`),
          fetch(`${API_URL}/products/categories`),
        ]);
        if (!productResponse.ok || !categoryResponse.ok) throw new Error('Request failed');
        setProducts(await productResponse.json());
        setCategories(await categoryResponse.json());
      } catch {
        setError('Products could not load. Please check your connection and try again.');
      } finally {
        setLoading(false);
      }
    }
    loadStoreData();
  }, []);

  // Filter first, then sort a copy of the results if a price order is chosen.
  let shownProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || product.category === category;
    return matchesSearch && matchesCategory;
  });
  if (sortOrder === 'low') shownProducts = [...shownProducts].sort((a, b) => a.price - b.price);
  if (sortOrder === 'high') shownProducts = [...shownProducts].sort((a, b) => b.price - a.price);

  return <>
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow">THE EVERYDAY EDIT</p><h1>Good things<br />for <em>good living.</em></h1><p>Little upgrades and lovely details for every day.</p><a className="button" href="#shop">Explore the collection</a></div>
      <div className="hero-art" aria-label="Decorative still life illustration"><div className="sun" /><div className="vase vase-large" /><div className="vase vase-small" /><div className="book" /><span className="art-caption">GOOD THINGS, FOUND.</span></div>
    </section>
    <section className="shop-section" id="shop">
      <div className="section-heading"><div><p className="eyebrow">THE GOOD STUFF</p><h2>Find your <em>favourite.</em></h2></div><p>Useful, beautiful, and just the right amount of fun.</p></div>
      <div className="filters">
        <input aria-label="Search products" placeholder="Search products..." value={search} onChange={(event) => setSearch(event.target.value)} />
        <select aria-label="Choose a category" value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All categories</option>{categories.map((name) => <option key={name} value={name}>{name}</option>)}</select>
        <select aria-label="Sort products" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
      </div>
      {loading && <p className="message">Loading products...</p>}
      {error && <p className="message error">{error}</p>}
      {!loading && !error && shownProducts.length === 0 && <p className="message">No products found. Try changing your search.</p>}
      {!loading && !error && <div className="product-grid">{shownProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>}
    </section>
  </>;
}

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`${API_URL}/products/${id}`)
      .then((response) => { if (!response.ok) throw new Error('Not found'); return response.json(); })
      .then(setProduct)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="message">Loading product...</p>;
  if (error || !product) return <p className="message">We could not find that product. <Link to="/">Return to the shop</Link></p>;
  return <main className="detail-page"><Link to="/" className="back-link">← Back to products</Link><div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.title} /></div><div><p className="eyebrow">{product.category}</p><h1>{product.title}</h1><p className="rating">★ {product.rating.rate} ({product.rating.count} reviews)</p><p className="detail-price">${product.price.toFixed(2)}</p><p className="description">{product.description}</p><button className="button" onClick={() => addToCart(product)}>Add to bag</button></div></div></main>;
}

function CartPage() {
  const { cart, changeQuantity, removeFromCart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (cart.length === 0) return <section className="empty-cart"><div className="bag-icon">♡</div><h1>Your bag is empty.</h1><p>There are good things waiting to be found.</p><Link to="/" className="button">Continue shopping</Link></section>;
  return <section className="cart-page"><p className="eyebrow">YOUR LITTLE HAUL</p><h1>Your bag.</h1><div className="cart-layout"><div>{cart.map((item) => <article className="cart-item" key={item.id}><img src={item.image} alt={item.title} /><div><h2>{item.title}</h2><p>${item.price.toFixed(2)}</p><div className="quantity"><button aria-label="Decrease quantity" onClick={() => changeQuantity(item.id, -1)}>−</button><span>{item.quantity}</span><button aria-label="Increase quantity" onClick={() => changeQuantity(item.id, 1)}>+</button></div></div><div className="cart-item-end"><strong>${(item.price * item.quantity).toFixed(2)}</strong><button className="remove" onClick={() => removeFromCart(item.id)}>Remove</button></div></article>)}</div><aside className="summary"><h2>Order summary</h2><p><span>Subtotal</span><span>${total.toFixed(2)}</span></p><p><span>Shipping</span><span>Free</span></p><p className="total"><span>Total</span><strong>${total.toFixed(2)}</strong></p><button className="button" onClick={() => window.alert('Checkout is a demo for this project.')}>Continue to checkout</button></aside></div></section>;
}

function NotFoundPage() { return <section className="not-found"><p className="eyebrow">404 — PAGE NOT FOUND</p><h1>This page wandered off.</h1><p>Let’s get you back to the good stuff.</p><Link to="/" className="button">Back to the shop</Link></section>; }

function AppContent() { return <><Header /><Routes><Route path="/" element={<HomePage />} /><Route path="/product/:id" element={<ProductPage />} /><Route path="/cart" element={<CartPage />} /><Route path="*" element={<NotFoundPage />} /></Routes><footer className="footer"><Link to="/" className="footer-brand">shoply.</Link><span>Good things for your every day.</span><span>Made with care ♡</span></footer></>; }

export default function App() { return <CartProvider><AppContent /></CartProvider>; }
