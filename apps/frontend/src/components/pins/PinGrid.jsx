import Masonry from 'react-masonry-css';
import PinCard from './PinCard';

const breakpointColumns = {
  default: 5,
  1400: 4,
  1100: 3,
  768: 2,
  500: 1,
};

export default function PinGrid({ pins }) {
  if (!pins || pins.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon">📌</div>
        <div className="empty-state__text">Aucun pin trouvé</div>
      </div>
    );
  }

  return (
    <Masonry
      breakpointCols={breakpointColumns}
      className="masonry-grid"
      columnClassName="masonry-grid__column"
    >
      {pins.map((pin) => (
        <PinCard key={pin._id} pin={pin} />
      ))}
    </Masonry>
  );
}
