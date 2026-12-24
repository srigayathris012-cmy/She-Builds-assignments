import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../CartContext';

export default function Header() {
  const { itemCount } = useCart();
  return <header className="header">
    <Link to="/" className="brand"><span className="brand-mark">s.</span> shoply<span className="brand-dot">.</span></Link>
    <nav><NavLink to="/">Shop</NavLink><Link to="/#shop">Products</Link></nav>
    <Link className="cart-link" to="/cart">Bag <span>{itemCount}</span></Link>
  </header>;
}
