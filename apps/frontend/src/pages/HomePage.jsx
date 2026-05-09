import { useState, useEffect } from 'react';
import { pinsAPI, categoriesAPI } from '../services/api';
import PinGrid from '../components/pins/PinGrid';

export default function HomePage() {
  const [pins, setPins] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cursor, setCursor] = useState(null);

  useEffect(() => {
    loadPins();
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const { data } = await categoriesAPI.getAll();
      setCategories(data);
    } catch (err) { console.error(err); }
  };

  const loadPins = async (cat = null) => {
    setLoading(true);
    try {
      if (cat) {
        const { data } = await pinsAPI.byCategory(cat);
        setPins(data);
      } else {
        const { data } = await pinsAPI.getAll();
        setPins(data.pins || []);
        setCursor(data.nextCursor);
      }
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const handleCategory = (slug) => {
    if (activeCategory === slug) {
      setActiveCategory(null);
      loadPins();
    } else {
      setActiveCategory(slug);
      loadPins(slug);
    }
  };

  const loadMore = async () => {
    if (!cursor) return;
    try {
      const { data } = await pinsAPI.getAll(cursor);
      setPins((prev) => [...prev, ...(data.pins || [])]);
      setCursor(data.nextCursor);
    } catch (err) { console.error(err); }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-header__title">Découvrez l'inspiration ✨</h1>
        <p className="page-header__subtitle">Explorez des milliers de pins créatifs</p>
      </div>

      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat._id}
            className={`category-pill ${activeCategory === cat.slug ? 'category-pill--active' : ''}`}
            onClick={() => handleCategory(cat.slug)}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loader"><div className="spinner" /></div>
      ) : (
        <PinGrid pins={pins} />
      )}

      {cursor && !loading && (
        <div style={{ textAlign: 'center', padding: '24px' }}>
          <button className="btn btn--secondary" onClick={loadMore}>Charger plus</button>
        </div>
      )}
    </div>
  );
}
