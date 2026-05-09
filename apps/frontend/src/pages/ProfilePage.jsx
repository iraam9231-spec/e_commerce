import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { usersAPI, pinsAPI } from '../services/api';
import PinGrid from '../components/pins/PinGrid';

export default function ProfilePage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [pins, setPins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      usersAPI.getById(id),
      pinsAPI.byUser(id),
    ]).then(([userData, pinsData]) => {
      setUser(userData.data);
      setPins(pinsData.data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="loader"><div className="spinner" /></div>;
  if (!user) return <div className="empty-state"><div className="empty-state__text">Utilisateur non trouvé</div></div>;

  return (
    <div className="profile">
      <div className="profile__header">
        <div className="profile__avatar">{user.username?.charAt(0).toUpperCase()}</div>
        <div>
          <h1 className="profile__name">{user.username}</h1>
          <p className="profile__bio">{user.bio || 'Aucune bio'}</p>
          <div className="profile__stats">
            <div><span className="profile__stat-value">{user.followers?.length || 0}</span> <span className="profile__stat-label">followers</span></div>
            <div><span className="profile__stat-value">{user.following?.length || 0}</span> <span className="profile__stat-label">following</span></div>
            <div><span className="profile__stat-value">{pins.length}</span> <span className="profile__stat-label">pins</span></div>
          </div>
        </div>
      </div>
      <PinGrid pins={pins} />
    </div>
  );
}
