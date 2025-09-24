import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Customer_Login.css';

function Customer_Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
        console.log('Attempting login with:', { username, password }); // Debug log
        
        const response = await fetch('http://localhost:5000/api/login/user', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        console.log('Login response status:', response.status); // Debug log
        
        const data = await response.json();
        console.log('Login response data:', data); // Debug log
        
        if (!response.ok) {
            throw new Error(data.message || 'Login failed');
        }

        // Store the received data
        localStorage.setItem('token', data.token);
        localStorage.setItem('userId', data.user.userId);
        localStorage.setItem('customer_name', `${data.user.firstName} ${data.user.lastName}`);
        
        console.log('Login successful, navigating to /flight-booking'); // Debug log
        navigate('/flight-booking');
    } catch (err) {
        console.error('Login error:', err); // Debug log
        setError(err.message);
        setTimeout(() => setError(''), 3000);
    } finally {
        setIsLoading(false);
    }
};

    return (
        <div className="login-wrapper">
            <div className="login-box">
                <h2 className="login-title">Welcome Back</h2>
                <p className="login-subtitle">Sign in to your account</p>
                
                {error && <div className="login-error">{error}</div>}

                <form onSubmit={handleLogin}>
                    <div className="input-field">
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Username"
                            required
                        />
                    </div>
                    <div className="input-field">
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            required
                        />
                    </div>
                    <button type="submit" disabled={isLoading}>
                        {isLoading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <p className="login-footer">
                    Don't have an account? <a href="/customer-signup">Sign up</a>
                </p>
            </div>
        </div>
    );
}

export default Customer_Login;