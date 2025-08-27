import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, signOut } = useAuth();
  const { count, setOpen } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-4">
        <Link to="/" className="text-lg font-bold text-brand-700">Hydra Store</Link>
        <div className="hidden flex-1 gap-5 text-sm text-slate-600 md:flex">
          <Link to="/" className="hover:text-brand-700">Catalog</Link>
          <Link to="/orders" className="hover:text-brand-700">Orders</Link>
          {user?.role === 'admin' && <Link to="/admin" className="hover:text-brand-700">Admin</Link>}
        </div>
        <button onClick={() => setOpen(true)} className="rounded-lg bg-brand-700 px-3 py-2 text-sm text-white">
          Cart ({count})
        </button>
        {user ? (
          <button onClick={signOut} className="text-sm text-slate-600">{user.name} · Sign out</button>
        ) : (
          <Link to="/login" className="text-sm text-brand-700">Sign in</Link>
        )}
      </nav>
    </header>
  );
}
