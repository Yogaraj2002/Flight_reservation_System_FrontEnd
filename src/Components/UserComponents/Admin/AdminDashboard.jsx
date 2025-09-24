import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

function AdminDashboard() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('customers');
    const [customers, setCustomers] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [flights, setFlights] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [editingBooking, setEditingBooking] = useState(null);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [pdfLoading, setPdfLoading] = useState(false);

    useEffect(() => {
        fetchData();
    }, [activeTab, selectedCustomer]);

    const fetchData = async () => {
        try {
            setIsLoading(true);
            setError('');
            
            if (activeTab === 'customers') {
                const response = await fetch('http://localhost:5000/api/admin/customers');
                if (!response.ok) throw new Error('Failed to fetch customers');
                const data = await response.json();
                setCustomers(data);
            } 
            else if (activeTab === 'bookings') {
                const url = selectedCustomer 
                    ? `http://localhost:5000/api/admin/customers/${selectedCustomer}/bookings`
                    : 'http://localhost:5000/api/admin/bookings';
                const response = await fetch(url);
                if (!response.ok) throw new Error('Failed to fetch bookings');
                const data = await response.json();
                setBookings(data);
            }
            else if (activeTab === 'flights') {
                const response = await fetch('http://localhost:5000/api/admin/flights');
                if (!response.ok) throw new Error('Failed to fetch flights');
                const data = await response.json();
                setFlights(data);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCustomerSelect = (userId) => {
        setSelectedCustomer(userId);
        setActiveTab('bookings');
    };

    const handleEditClick = (booking) => {
        setEditingBooking(booking);
    };

    const handleCancelBooking = async (bookingId) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;
        
        try {
            setIsLoading(true);
            setError('');
            
            const response = await fetch(`http://localhost:5000/api/admin/bookings/${bookingId}/cancel`, {
                method: 'PUT'
            });
            
            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || 'Cancellation failed');
            }
            
            await fetchData();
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
            
            const response = await fetch(`http://localhost:5000/api/admin/bookings/${bookingId}/pdf`);
            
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
        navigate('/admin-login');
    };

    return (
        <div className="admin-dashboard">
            <header className="admin-header">
                <h1>Flight Booking Admin Dashboard</h1>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </header>

            <nav className="admin-nav">
                <button 
                    className={activeTab === 'customers' ? 'active' : ''}
                    onClick={() => { setActiveTab('customers'); setSelectedCustomer(null); }}
                >
                    Customers
                </button>
                <button 
                    className={activeTab === 'bookings' ? 'active' : ''}
                    onClick={() => { setActiveTab('bookings'); setSelectedCustomer(null); }}
                >
                    {selectedCustomer ? 'Customer Bookings' : 'All Bookings'}
                </button>
                <button 
                    className={activeTab === 'flights' ? 'active' : ''}
                    onClick={() => { setActiveTab('flights'); setSelectedCustomer(null); }}
                >
                    Flights
                </button>
            </nav>

            {error && <div className="error-message">{error}</div>}

            <main className="admin-content">
                {isLoading ? (
                    <div className="loading">Loading...</div>
                ) : activeTab === 'customers' ? (
                    <div className="customers-section">
                        <h2>Customers</h2>
                        <div className="customers-table-container">
                            <table className="customers-table">
                                <thead>
                                    <tr>
                                        <th>User ID</th>
                                        <th>Username</th>
                                        <th>Email</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {customers.map(customer => (
                                        <tr key={customer.user_id}>
                                            <td>{customer.user_id}</td>
                                            <td>{customer.username}</td>
                                            <td>{customer.email}</td>
                                            <td>
                                                <button 
                                                    onClick={() => handleCustomerSelect(customer.user_id)}
                                                    className="view-btn"
                                                >
                                                    View Bookings
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : activeTab === 'bookings' ? (
                    <div className="bookings-section">
                        <h2>{selectedCustomer ? 'Customer Bookings' : 'All Bookings'}</h2>
                        {selectedCustomer && (
                            <button 
                                onClick={() => setSelectedCustomer(null)}
                                className="back-btn"
                            >
                                ← Back to All Bookings
                            </button>
                        )}
                        <div className="bookings-table-container">
                            <table className="bookings-table">
                                <thead>
                                    <tr>
                                        <th>Booking ID</th>
                                        <th>User ID</th>
                                        <th>Passenger</th>
                                        <th>Flight</th>
                                        <th>Route</th>
                                        <th>Date</th>
                                        <th>Price</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bookings.map(booking => (
                                        <tr key={booking.booking_id}>
                                            <td>{booking.booking_id}</td>
                                            <td>{booking.user_id}</td>
                                            <td>{booking.passenger_name}</td>
                                            <td>{booking.flight_number} ({booking.airline})</td>
                                            <td>{booking.from_location} → {booking.to_location}</td>
                                            <td>{new Date(booking.booking_date).toLocaleDateString()}</td>
                                            <td>₹{booking.total_price}</td>
                                            <td className={`status-${booking.status}`}>{booking.status}</td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button 
                                                        onClick={() => handleEditClick(booking)}
                                                        className="edit-btn"
                                                    >
                                                        View
                                                    </button>
                                                    {booking.status !== 'cancelled' && (
                                                        <button 
                                                            onClick={() => handleCancelBooking(booking.booking_id)}
                                                            className="cancel-btn"
                                                        >
                                                            Cancel
                                                        </button>
                                                    )}
                                                    <button 
                                                        onClick={() => handleDownloadPDF(booking.booking_id)}
                                                        disabled={pdfLoading}
                                                        className="pdf-btn"
                                                    >
                                                        {pdfLoading ? 'Generating...' : 'PDF'}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {editingBooking && (
                            <div className="edit-modal">
                                <div className="modal-content">
                                    <h3>Booking Details #{editingBooking.booking_id}</h3>
                                    <div className="booking-details">
                                        <div className="detail-row">
                                            <span className="detail-label">Passenger:</span>
                                            <span className="detail-value">{editingBooking.passenger_name}</span>
                                        </div>
                                        <div className="detail-row">
                                            <span className="detail-label">Flight:</span>
                                            <span className="detail-value">{editingBooking.flight_number} ({editingBooking.airline})</span>
                                        </div>
                                        <div className="detail-row">
                                            <span className="detail-label">Route:</span>
                                            <span className="detail-value">{editingBooking.from_location} → {editingBooking.to_location}</span>
                                        </div>
                                        <div className="detail-row">
                                            <span className="detail-label">Booking Date:</span>
                                            <span className="detail-value">{new Date(editingBooking.booking_date).toLocaleString()}</span>
                                        </div>
                                        <div className="detail-row">
                                            <span className="detail-label">Price:</span>
                                            <span className="detail-value">₹{editingBooking.total_price}</span>
                                        </div>
                                        <div className="detail-row">
                                            <span className="detail-label">Status:</span>
                                            <span className={`detail-value status-${editingBooking.status}`}>{editingBooking.status}</span>
                                        </div>
                                    </div>
                                    <div className="modal-buttons">
                                        <button 
                                            onClick={() => setEditingBooking(null)}
                                            className="cancel-btn"
                                        >
                                            Close
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ) : activeTab === 'flights' ? (
                    <div className="flights-section">
                        <h2>Flights Management</h2>
                        <div className="flights-table-container">
                            <table className="flights-table">
                                <thead>
                                    <tr>
                                        <th>Flight ID</th>
                                        <th>Flight Number</th>
                                        <th>Airline</th>
                                        <th>Departure</th>
                                        <th>Arrival</th>
                                        <th>From</th>
                                        <th>To</th>
                                        <th>Price</th>
                                        <th>Seats</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {flights.map(flight => (
                                        <tr key={flight.flight_id}>
                                            <td>{flight.flight_id}</td>
                                            <td>{flight.flight_number}</td>
                                            <td>{flight.airline}</td>
                                            <td>{new Date(flight.departure_time).toLocaleString()}</td>
                                            <td>{new Date(flight.arrival_time).toLocaleString()}</td>
                                            <td>{flight.departure_airport}</td>
                                            <td>{flight.arrival_airport}</td>
                                            <td>₹{flight.price}</td>
                                            <td>{flight.available_seats}</td>
                                            <td>{flight.status}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : null}
            </main>
        </div>
    );
}

export default AdminDashboard;