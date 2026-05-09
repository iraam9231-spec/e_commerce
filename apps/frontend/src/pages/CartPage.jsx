import { useEffect } from 'react';
import { useCartStore } from '../stores/cartStore';
import { FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { cart, loading, fetchCart, removeItem, clearCart } = useCartStore();

  useEffect(() => { fetchCart(); }, []);

  const handleRemove = async (productId) => {
    await removeItem(productId);
    toast.success('Retiré du panier');
  };

  if (loading) return <div className="loader"><div className="spinner" /></div>;

  const items = cart?.items || [];
  const total = items.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);

  return (
    <div className="cart-page">
      <h1 className="cart-page__title">Mon Panier ({items.length})</h1>
      {items.length === 0 ? (
        <div className="empty-state"><div className="empty-state__icon">🛒</div><div className="empty-state__text">Votre panier est vide</div></div>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.product?._id} className="cart-item">
              {item.product?.images?.[0] && <img className="cart-item__image" src={item.product.images[0]} alt={item.product.name} />}
              <div className="cart-item__info">
                <div className="cart-item__name">{item.product?.name}</div>
                <div className="cart-item__price">{item.product?.price}€ x {item.quantity}</div>
              </div>
              <button className="btn btn--danger" style={{ padding: '8px' }} onClick={() => handleRemove(item.product?._id)}><FiTrash2 /></button>
            </div>
          ))}
          <div style={{ marginTop: '24px', padding: '24px', background: 'var(--bg-card)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '1.2rem', fontWeight: 700 }}>
              <span>Total</span><span>{total.toFixed(2)}€</span>
            </div>
            <button className="btn btn--primary btn--full">Commander</button>
          </div>
        </>
      )}
    </div>
  );
}
