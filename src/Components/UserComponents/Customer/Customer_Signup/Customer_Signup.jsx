import React, { useState } from 'react';
import './Customer_Signup.css'; 
import { useNavigate } from 'react-router-dom'; 

function Customer_Signup() {
    const navigate = useNavigate(); 

    
    const [formData, setFormData] = useState({
        firstName: '', 
        lastName: '',  
        username: '',  
        password: '',
        phoneNumber: '', 
        email: '',

    });

    const change = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const signup = async () => {

        if (!formData.firstName || !formData.lastName || !formData.username || !formData.password || !formData.phoneNumber || !formData.email) {
            alert('All fields are required.');
            return;
        }
        if (formData.password.length < 6) { 
            alert('Password must be at least 6 characters long.');
            return;
        }

        try {
        
            const response = await fetch('http://localhost:5000/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData), 
            });

        
            if (!response.ok) {
                const errorData = await response.json(); 
                alert(errorData.message || 'Registration failed. Please try again.');
                return; 
            }

            const data = await response.json();

            alert(data.message); 
            setFormData({ 
                firstName: '',
                lastName: '',
                username: '',
                password: '',
                phoneNumber: '',
                email: '',
            });
            navigate('/customer-login'); 

        } catch (error) {
            console.error('Signup Error:', error);
            alert('An unexpected error occurred during signup. Please try again.');
        }
    };

    return (
        <div className="signup-container-wrapper">
            <div className="signup-form-customer">
                <h2>Customer Signup</h2>
                <input
                    className="signup-input-field"
                    name="firstName" 
                    placeholder="First Name"
                    onChange={change}
                    value={formData.firstName}
                />
                 <input
                    className="signup-input-field"
                    name="lastName" 
                    placeholder="Last Name"
                    onChange={change}
                    value={formData.lastName}
                />
                <input
                    className="signup-input-field"
                    name="username" 
                    placeholder="Username" 
                    onChange={change}
                    value={formData.username}
                />
                <input
                    className="signup-input-field"
                    name="password"
                    type="password"
                    placeholder="Password"
                    onChange={change}
                    value={formData.password}
                />
                <input
                    className="signup-input-field"
                    name="phoneNumber" 
                    placeholder="Phone Number" 
                    onChange={change}
                    value={formData.phoneNumber}
                />
                <input
                    className="signup-input-field"
                    name="email"
                    type="email" 
                    placeholder="Email ID"
                    onChange={change}
                    value={formData.email}
                />
                <button className="signup-submit-button" onClick={signup}>Sign Up</button>
            </div>
        </div>
    );
}

export default Customer_Signup;