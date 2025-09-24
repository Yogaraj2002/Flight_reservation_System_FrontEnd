import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './MyBookings.css';

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [editingBooking, setEditingBooking] = useState(null);
    const [editForm, setEditForm] = useState({
        fromLocation: '',
        toLocation: '',
        passengerMobile: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [pdfLoading, setPdfLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            setIsLoading(true);
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/api/bookings/user', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch bookings');
            }
            
            const data = await response.json();
            setBookings(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleEditClick = (booking) => {
        setEditingBooking(booking);
        setEditForm({
            fromLocation: booking.from_location,
            toLocation: booking.to_location,
            passengerMobile: booking.passenger_mobile
        });
    };

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleEditSubmit = async () => {
        try {
            setIsLoading(true);
            setError('');
            
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5000/api/bookings/${editingBooking.booking_id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    fromLocation: editForm.fromLocation,
                    toLocation: editForm.toLocation,
                    passengerMobile: editForm.passengerMobile
                })
            });
            
            if (!response.ok) {
                throw new Error('Update failed');
            }
            
            const data = await response.json();
            
            setBookings(prev => prev.map(booking => 
                booking.booking_id === editingBooking.booking_id ? data.booking : booking
            ));
            
            setEditingBooking(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancelBooking = async (bookingId) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;
        
        try {
            setIsLoading(true);
            setError('');
            
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5000/api/bookings/${bookingId}/cancel`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            if (!response.ok) {
                throw new Error('Cancellation failed');
            }
            
            setBookings(prev => prev.map(booking => 
                booking.booking_id === bookingId ? {...booking, status: 'cancelled'} : booking
            ));
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDownloadPDF = async (bookingId) => {
        try {
            setPdfLoading(true);
            setError('');
            
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5000/api/bookings/${bookingId}/pdf`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to generate PDF');
            }
            
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `booking_${bookingId}.pdf`;
            document.body.appendChild(a);
            a.click();
            
            setTimeout(() => {
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);
            }, 100);
        } catch (err) {
            setError(err.message);
        } finally {
            setPdfLoading(false);
        }
    };
            
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('customer_name');
        navigate('/customer-login');
    };

    return (
        <div className="my-bookings-container">
            <div className="my-bookings-header">
                <h2>My Bookings</h2>
                <button onClick={handleLogout} className="logout-button">Logout</button>
            </div>
            
            {error && <div className="error-message">{error}</div>}
            
            {isLoading && !editingBooking ? (
                <div className="loading-spinner">Loading bookings...</div>
            ) : bookings.length === 0 ? (
                <p className="no-bookings">No bookings found. <button onClick={() => navigate('/flight-booking')}>Book a flight</button></p>
            ) : (
                <div className="bookings-list">
                    {bookings.map(booking => (
                        <div key={booking.booking_id} className="booking-card">
                            <div className="booking-header">
                                <h3>Booking #{booking.booking_id}</h3>
                                <span className={`status ${booking.status}`}>{booking.status}</span>
                            </div>
                            
                            <div className="booking-details">
                                <p><strong>Passenger:</strong> {booking.passenger_name}</p>
                                <p><strong>Flight:</strong> {booking.flight_number} ({booking.airline})</p>
                                <p><strong>Route:</strong> {booking.from_location} → {booking.to_location}</p>
                                <p><strong>Departure:</strong> {new Date(booking.departure_time).toLocaleString()}</p>
                                <p><strong>Arrival:</strong> {new Date(booking.arrival_time).toLocaleString()}</p>
                                <p><strong>Price:</strong> ₹{Number(booking.total_price).toFixed(2)}</p>
                                <p><strong>Booked on:</strong> {new Date(booking.booking_date).toLocaleString()}</p>
                            </div>
                            
                            <div className="booking-actions">
                                {booking.status !== 'cancelled' && (
                                    <>
                                        <button 
                                            onClick={() => handleEditClick(booking)}
                                            disabled={isLoading}
                                            className="edit-button"
                                        >
                                            Edit
                                        </button>
                                        <button 
                                            onClick={() => handleCancelBooking(booking.booking_id)}
                                            disabled={isLoading}
                                            className="cancel-button"
                                        >
                                            Cancel
                                        </button>
                                    </>
                                )}
                                <button 
                                    onClick={() => handleDownloadPDF(booking.booking_id)}
                                    disabled={pdfLoading}
                                    className="pdf-button"
                                >
                                    {pdfLoading ? 'Generating...' : 'Download PDF'}
                                </button>
                            </div>
                            
                            {editingBooking?.booking_id === booking.booking_id && (
                                <div className="edit-form">
                                    <h4>Edit Booking</h4>
                                    <div className="form-group">
                                        <label>From</label>
                                        <input
                                            type="text"
                                            name="fromLocation"
                                            value={editForm.fromLocation}
                                            onChange={handleEditChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>To</label>
                                        <input
                                            type="text"
                                            name="toLocation"
                                            value={editForm.toLocation}
                                            onChange={handleEditChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Mobile Number</label>
                                        <input
                                            type="tel"
                                            name="passengerMobile"
                                            value={editForm.passengerMobile}
                                            onChange={handleEditChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-buttons">
                                        <button 
                                            onClick={handleEditSubmit}
                                            disabled={isLoading}
                                            className="confirm-button"
                                        >
                                            {isLoading ? 'Updating...' : 'Confirm Changes'}
                                        </button>
                                        <button 
                                            onClick={() => setEditingBooking(null)}
                                            disabled={isLoading}
                                            className="cancel-button"
                                        >
                                           Cancel
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyBookings;