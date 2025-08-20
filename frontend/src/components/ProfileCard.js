import React from 'react';
import { FaEnvelope, FaPhoneAlt, FaUserCircle } from 'react-icons/fa';

const ProfileCard = ({ user }) => {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <FaUserCircle style={styles.avatar} />
        <h2 style={styles.name}>Welcome, {user.Name}</h2>
        <div style={styles.info}>
          <p><FaEnvelope style={styles.icon} /> {user.Email}</p>
          <p><FaPhoneAlt style={styles.icon} /> {user.Phone_Number}</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '50px'
  },
  card: {
    background: '#f9f9f9',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    textAlign: 'center',
    width: '350px'
  },
  avatar: {
    fontSize: '60px',
    color: '#007bff',
    marginBottom: '10px'
  },
  name: {
    marginBottom: '20px',
    color: '#333'
  },
  info: {
    fontSize: '16px',
    color: '#555',
    lineHeight: '1.6'
  },
  icon: {
    marginRight: '8px',
    color: '#007bff'
  }
};

export default ProfileCard;