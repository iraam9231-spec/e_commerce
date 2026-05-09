import { useNavigate } from 'react-router-dom';
import { FiHeart, FiBookmark } from 'react-icons/fi';
import { BsPlayFill } from 'react-icons/bs';

export default function PinCard({ pin }) {
  const navigate = useNavigate();

  return (
    <div className="pin-card" onClick={() => navigate(`/pin/${pin._id}`)}>
      {pin.mediaType === 'video' ? (
        <>
          <img
            className="pin-card__media"
            src={pin.thumbnailUrl || pin.mediaUrl}
            alt={pin.title}
            loading="lazy"
          />
          <span className="pin-card__video-badge"><BsPlayFill /> Vidéo</span>
        </>
      ) : (
        <img
          className="pin-card__media"
          src={pin.mediaUrl}
          alt={pin.title}
          loading="lazy"
        />
      )}

      <div className="pin-card__overlay">
        <div className="pin-card__title">{pin.title}</div>
        <div className="pin-card__author">
          {pin.author?.avatar ? (
            <img src={pin.author.avatar} alt={pin.author.username} />
          ) : (
            <span style={{
              width: 24, height: 24, borderRadius: '50%',
              background: 'var(--accent-gradient)', display: 'inline-flex',
              alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem',
              fontWeight: 700, color: 'white'
            }}>
              {pin.author?.username?.charAt(0).toUpperCase()}
            </span>
          )}
          <span>{pin.author?.username}</span>
        </div>
      </div>

      <div className="pin-card__actions" onClick={(e) => e.stopPropagation()}>
        <button className="pin-card__btn"><FiHeart /></button>
        <button className="pin-card__btn pin-card__btn--save"><FiBookmark /> Save</button>
      </div>

      {pin.product && (
        <div className="pin-card__price">{pin.product.price}€</div>
      )}
    </div>
  );
}
