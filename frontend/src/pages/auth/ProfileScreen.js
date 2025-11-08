import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const ProfileScreen = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  return (
    <div className="profile-container">
      <h1>Mon Profil</h1>
      {user && (
        <div>
          <p>Nom: {user.name}</p>
          <p>Email: {user.email}</p>
          {/* Autres informations du profil */}
        </div>
      )}
    </div>
  );
};

export default ProfileScreen;