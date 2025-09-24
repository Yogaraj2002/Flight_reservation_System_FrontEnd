import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin_Login.css';

function Admin_Login() {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleAdminAuth = (e) => {
    e.preventDefault();
    if (id === 'FlyHigh@2025' && password === '292002') {
      navigate('/admin-dashboard');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="admin-auth-container">
      <div className="admin-auth-box">
        <h1 className="admin-auth-title">Admin Portal</h1>
        <form className="admin-auth-form" onSubmit={handleAdminAuth}>
          <div className="admin-input-field">
            <label htmlFor="adminIdInput" className="admin-input-label">Admin ID</label>
            <input 
              id="adminIdInput"
              type="text" 
              className="admin-text-input"
              value={id}
              onChange={(e) => setId(e.target.value)}
              required
            />
          </div>
          <div className="admin-input-field">
            <label htmlFor="adminPassInput" className="admin-input-label">Password</label>
            <input 
              id="adminPassInput"
              type="password" 
              className="admin-text-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="admin-auth-error">{error}</p>}
          <button type="submit" className="admin-auth-submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Admin_Login;