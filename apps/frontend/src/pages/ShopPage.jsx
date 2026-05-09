import { useState, useEffect } from 'react';
import { productsAPI } from '../services/api';
import { useCartStore } from '../stores/cartStore';
import { FiShoppingCart } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCartStore();

  useEffect(() => {
    productsAPI.getAll().then(({ data }) => { setProducts(data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const handleAdd = async (productId) => {
    try { await addItem(productId); toast.success('Ajouté au panier !'); } catch { toast.error('Erreur'); }
  };

  if (loading) return <div className="loader"><div className="spinner" /></div>;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-header__title">Shop</h1>
        <p className="page-header__subtitle">Découvrez nos produits</p>
      </div>
      <div className="shop-grid">
        {products.map((p) => (
          <div key={p._id} className="product-card">
            {p.images?.[0] && <img className="product-card__image" src={p.images[0]} alt={p.name} />}
            <div className="product-card__info">
              <div className="product-card__name">{p.name}</div>
              <div className="product-card__seller">{p.seller?.username}</div>
              <div className="product-card__bottom">
                <div className="product-card__price">{p.price}€</div>
                <button className="btn btn--primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }} onClick={() => handleAdd(p._id)}>
                  <FiShoppingCart /> Ajouter
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {products.length === 0 && <div className="empty-state"><div className="empty-state__icon">🛍️</div><div className="empty-state__text">Aucun produit pour le moment</div></div>}
    </div>
  );
}
