import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiShoppingCart, FiPlus, FiBell } from 'react-icons/fi';
import { useAuthStore } from '../../stores/authStore';

export default function Navbar() {
  const { user, isAuthenticated, logout, init } = useAuthStore();
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState('');
  const navigate = useNavigate();

  useEffect(() => { init(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}${searchType ? `&type=${searchType}` : ''}`);
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__logo">PinShop</Link>

      <form className="navbar__search" onSubmit={handleSearch}>
        <FiSearch className="navbar__search-icon" />
        <input
          type="text"
          placeholder="Rechercher des pins, produits, utilisateurs..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="navbar__search-type">
          <select value={searchType} onChange={(e) => setSearchType(e.target.value)}>
            <option value="">Tout</option>
            <option value="pins">Pins</option>
            <option value="products">Produits</option>
            <option value="users">Users</option>
            <option value="boards">Boards</option>
          </select>
        </div>
      </form>

      <div className="navbar__nav">
        <Link to="/" className="navbar__link">Accueil</Link>
        <Link to="/explore" className="navbar__link">Explorer</Link>
        <Link to="/shop" className="navbar__link">Shop</Link>

        {isAuthenticated ? (
          <>
            <Link to="/cart" className="navbar__link" title="Panier">
              <FiShoppingCart size={18} />
            </Link>
            <Link to="#" className="navbar__link" title="Notifications">
              <FiBell size={18} />
            </Link>
            <Link to={`/profile/${user?._id}`} className="navbar__avatar">
              {user?.username?.charAt(0).toUpperCase()}
            </Link>
            <button className="navbar__link" onClick={logout} style={{ background: 'none' }}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar__link">Connexion</Link>
            <Link to="/register" className="navbar__link navbar__link--active">Inscription</Link>
          </>
        )}
      </div>
    </nav>
  );
}
