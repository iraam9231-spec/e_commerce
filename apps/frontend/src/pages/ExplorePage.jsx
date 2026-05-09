import { useState, useEffect } from 'react';
import { categoriesAPI, pinsAPI } from '../services/api';
import PinGrid from '../components/pins/PinGrid';

export default function ExplorePage() {
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState(null);
  const [pins, setPins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    categoriesAPI.getAll().then(({ data }) => setCategories(data));
    pinsAPI.getAll().then(({ data }) => { setPins(data.pins || []); setLoading(false); });
  }, []);

  const selectCategory = async (slug) => {
    setLoading(true);
    setSelectedCat(slug);
    const { data } = await pinsAPI.byCategory(slug);
    setPins(data);
    setLoading(false);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-header__title">Explorer 🔍</h1>
        <p className="page-header__subtitle">Parcourez les catégories qui vous inspirent</p>
      </div>

      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat._id}
            className={`category-pill ${selectedCat === cat.slug ? 'category-pill--active' : ''}`}
            onClick={() => selectCategory(cat.slug)}
            style={selectedCat === cat.slug ? { background: cat.color, borderColor: cat.color } : {}}
          >
            <span>{cat.icon}</span> {cat.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loader"><div className="spinner" /></div>
      ) : (
        <PinGrid pins={pins} />
      )}
    </div>
  );
}
