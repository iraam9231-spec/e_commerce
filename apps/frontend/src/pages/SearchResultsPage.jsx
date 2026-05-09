import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchAPI } from '../services/api';
import PinGrid from '../components/pins/PinGrid';

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const type = searchParams.get('type') || '';

  const [activeTab, setActiveTab] = useState(type || 'all');
  const [results, setResults] = useState({ pins: [], products: [], users: [], boards: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!q) return;
    search();
  }, [q, activeTab]);

  const search = async () => {
    setLoading(true);
    try {
      if (activeTab === 'all') {
        const { data } = await searchAPI.all(q);
        setResults(data);
      } else if (activeTab === 'pins') {
        const { data } = await searchAPI.pins(q);
        setResults((prev) => ({ ...prev, pins: data }));
      } else if (activeTab === 'products') {
        const { data } = await searchAPI.products(q);
        setResults((prev) => ({ ...prev, products: data }));
      } else if (activeTab === 'users') {
        const { data } = await searchAPI.users(q);
        setResults((prev) => ({ ...prev, users: data }));
      } else if (activeTab === 'boards') {
        const { data } = await searchAPI.boards(q);
        setResults((prev) => ({ ...prev, boards: data }));
      }
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const tabs = [
    { key: 'all', label: 'Tout' },
    { key: 'pins', label: 'Pins' },
    { key: 'products', label: 'Produits' },
    { key: 'users', label: 'Utilisateurs' },
    { key: 'boards', label: 'Boards' },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-header__title">Résultats pour "{q}"</h1>
      </div>

      <div className="search-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`search-tab ${activeTab === tab.key ? 'search-tab--active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loader"><div className="spinner" /></div>
      ) : (
        <div>
          {(activeTab === 'all' || activeTab === 'pins') && results.pins?.length > 0 && (
            <div>
              {activeTab === 'all' && <div className="page-header"><h2>Pins</h2></div>}
              <PinGrid pins={results.pins} />
            </div>
          )}

          {(activeTab === 'all' || activeTab === 'products') && results.products?.length > 0 && (
            <div>
              {activeTab === 'all' && <div className="page-header"><h2>Produits</h2></div>}
              <div className="shop-grid">
                {results.products.map((p) => (
                  <div key={p._id} className="product-card">
                    {p.images?.[0] && <img className="product-card__image" src={p.images[0]} alt={p.name} />}
                    <div className="product-card__info">
                      <div className="product-card__name">{p.name}</div>
                      <div className="product-card__price">{p.price}€</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeTab === 'all' || activeTab === 'users') && results.users?.length > 0 && (
            <div style={{ padding: '24px' }}>
              {activeTab === 'all' && <h2 style={{ marginBottom: '16px' }}>Utilisateurs</h2>}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
                {results.users.map((u) => (
                  <div key={u._id} className="product-card" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px' }}>
                    <div className="navbar__avatar">{u.username?.charAt(0).toUpperCase()}</div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{u.username}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        {u.followers?.length || 0} followers
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab !== 'all' && !results[activeTab]?.length && (
            <div className="empty-state">
              <div className="empty-state__icon">🔍</div>
              <div className="empty-state__text">Aucun résultat trouvé</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
