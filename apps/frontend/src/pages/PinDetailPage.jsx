import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FiHeart, FiBookmark, FiShare2, FiShoppingCart } from 'react-icons/fi';
import { pinsAPI } from '../services/api';
import { useCartStore } from '../stores/cartStore';
import toast from 'react-hot-toast';

export default function PinDetailPage() {
  const { id } = useParams();
  const [pin, setPin] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCartStore();

  useEffect(() => {
    pinsAPI.getById(id).then(({ data }) => { setPin(data); setLoading(false); });
  }, [id]);

  const handleLike = async () => {
    await pinsAPI.like(id);
    setPin((p) => ({ ...p, likesCount: p.likesCount + 1 }));
    toast.success('Pin liké !');
  };

  const handleSave = async () => {
    await pinsAPI.save(id);
    toast.success('Pin sauvegardé !');
  };

  const handleAddToCart = async () => {
    if (pin?.product?._id) {
      await addItem(pin.product._id);
      toast.success('Ajouté au panier !');
    }
  };

  if (loading) return <div className="loader"><div className="spinner" /></div>;
  if (!pin) return <div className="empty-state"><div className="empty-state__text">Pin non trouvé</div></div>;

  return (
    <div className="pin-detail">
      <div className="pin-detail__media">
        {pin.mediaType === 'video' ? (
          <video src={pin.mediaUrl} controls autoPlay muted />
        ) : (
          <img src={pin.mediaUrl} alt={pin.title} />
        )}
      </div>

      <div className="pin-detail__info">
        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
          <button className="btn btn--primary" onClick={handleLike}>
            <FiHeart /> {pin.likesCount || 0}
          </button>
          <button className="btn btn--secondary" onClick={handleSave}>
            <FiBookmark /> Sauvegarder
          </button>
          <button className="btn btn--secondary">
            <FiShare2 />
          </button>
        </div>

        <h1 className="pin-detail__title">{pin.title}</h1>
        <p className="pin-detail__description">{pin.description}</p>

        {pin.author && (
          <div className="pin-detail__author">
            <div className="pin-detail__author-avatar">
              {pin.author.username?.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="pin-detail__author-name">{pin.author.username}</div>
              <div className="pin-detail__author-followers">
                {pin.author.followers?.length || 0} followers
              </div>
            </div>
            <button className="btn btn--primary" style={{ marginLeft: 'auto' }}>Suivre</button>
          </div>
        )}

        <div className="pin-detail__stats">
          <div className="pin-detail__stat">
            <FiHeart />
            <span className="pin-detail__stat-value">{pin.likesCount || 0}</span> likes
          </div>
          <div className="pin-detail__stat">
            <FiBookmark />
            <span className="pin-detail__stat-value">{pin.saves || 0}</span> saves
          </div>
        </div>

        {pin.tags?.length > 0 && (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
            {pin.tags.map((tag) => (
              <span key={tag} className="category-pill" style={{ padding: '6px 14px', fontSize: '0.8rem' }}>
                #{tag}
              </span>
            ))}
          </div>
        )}

        {pin.product && (
          <div style={{
            padding: '20px', background: 'var(--bg-secondary)',
            borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginTop: '16px'
          }}>
            <h3 style={{ marginBottom: '8px' }}>{pin.product.name}</h3>
            <div className="product-card__price" style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
              {pin.product.price}€
            </div>
            <button className="btn btn--primary btn--full" onClick={handleAddToCart}>
              <FiShoppingCart /> Ajouter au panier
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
