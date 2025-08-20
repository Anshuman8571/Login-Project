import React, { useEffect, useState } from 'react';
import { API_BASE } from '../utils/api';
import ProfileCard  from './ProfileCard';
const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${API_BASE}/profile`, {
      method: 'GET',
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) setError(data.error);
        else setUser(data);
      })
      .catch(() => setError('Server error'));
  }, []);

  if (error) return <p>{error}</p>;
  if (!user) return <p>Loading...</p>;

  return <ProfileCard user={user} />
};
export default ProfilePage;