import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './FlightBookingForm.css';

function FlightBookingForm() {
    const [flights, setFlights] = useState([]);
    const [selectedFlight, setSelectedFlight] = useState(null);
    const [bookingDetails, setBookingDetails] = useState({
        passengerName: '',
        passengerAge: '',
        passengerAadhar: '',
        passengerAddress: '',
        passengerMobile: '',
        passengerEmail: '',
        fromLocation: '',
        toLocation: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchFlights();
    }, []);

    const fetchFlights = async () => {
        try {
            setIsLoading(true);
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/api/flights', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            // Ensure data is an array and has the expected structure
            if (Array.isArray(data)) {
                // Transform the data to ensure all required fields are present
                const formattedFlights = data.map(flight => ({
                    flight_id: flight.flight_id,
                    flight_number: flight.flight_number || 'N/A',
                    airline: flight.airline || 'Unknown',
                    departure_airport: flight.departure_airport || 'N/A',
                    arrival_airport: flight.arrival_airport || 'N/A',
                    departure_time: flight.departure_time,
                    arrival_time: flight.arrival_time,
                    price: Number(flight.price) || 0,
                    available_seats: Number(flight.available_seats) || 0
                }));
                
                setFlights(formattedFlights);
            } else {
                console.error('Unexpected data format:', data);
                setError('Failed to load flights. Please try again.');
            }
        } catch (err) {
            console.error('Error fetching flights:', err);
            setError(err.message || 'Failed to load flights');
        } finally {
            setIsLoading(false);
        }
    };

    const handleFlightSelect = (flight) => {
        setSelectedFlight(flight);
        setBookingDetails(prev => ({
            ...prev,
            fromLocation: flight.departure_airport,
            toLocation: flight.arrival_airport
        }));
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setBookingDetails(prev => ({
            ...prev,
            [name]: value
        }));
    };

   const handleBookFlight = async () => {
    if (!selectedFlight) {
        setError('Please select a flight');
        return;
    }
    
    // Validation
    if (!bookingDetails.passengerName || !bookingDetails.passengerAge || 
        !bookingDetails.passengerAadhar || !bookingDetails.passengerAddress || 
        !bookingDetails.passengerMobile || !bookingDetails.passengerEmail) {
        setError('All fields are required');
        return;
    }

    try {
        setIsLoading(true);
        setError('');
        
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/bookings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                flightId: selectedFlight.flight_id,
                passengerName: bookingDetails.passengerName,
                passengerAge: bookingDetails.passengerAge,
                passengerAadhar: bookingDetails.passengerAadhar,
                passengerAddress: bookingDetails.passengerAddress,
                passengerMobile: bookingDetails.passengerMobile,
                passengerEmail: bookingDetails.passengerEmail,
                fromLocation: bookingDetails.fromLocation,
                toLocation: bookingDetails.toLocation
            })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Booking failed');
        }
            setTimeout(() => {
            navigate('/my-bookings');
        }, 100);
    } catch (err) {
        console.error('Booking error:', err);
        setError(err.message || 'Failed to create booking');
    } finally {
        setIsLoading(false);
    }
};

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('customer_name');
        navigate('/customer-login');
    };
   const handleNavigateToBookings = () => {
        navigate('/my-bookings');
    };
    return (
         <div className="flight-booking-container">
            <div className="flight-booking-header">
                <h2>Flight Booking</h2>
                                    <button 
                        onClick={handleNavigateToBookings} 
                        className="my-bookings-button"
                    >
                        My Bookings
                    </button>

                <button onClick={handleLogout} className="logout-button">Logout</button>
            </div>
            
            {error && <div className="error-message">{error}</div>}
            
            <div className="flight-booking-content">
                <div className="flight-list-container">
                    <h3>Available Flights</h3>
                    <div className="flight-list-scroll">
                        {isLoading ? (
                            <div className="loading-spinner">Loading flights...</div>
                        ) : flights.length === 0 ? (
                            <p className="no-flights">No flights available</p>
                        ) : (
                            <ul className="flight-list">
                                {flights.map(flight => (
                                    <li 
                                        key={flight.flight_id} 
                                        className={`flight-item ${selectedFlight?.flight_id === flight.flight_id ? 'selected' : ''}`}
                                        onClick={() => handleFlightSelect(flight)}
                                    >
                                        <div className="flight-info">
                                            <div className="flight-header">
                                                <span className="flight-airline">{flight.airline}</span>
                                                <span className="flight-number">{flight.flight_number}</span>
                                            </div>
                                            <div className="flight-route">
                                                <span className="airport">{flight.departure_airport}</span>
                                                <span className="arrow">→</span>
                                                <span className="airport">{flight.arrival_airport}</span>
                                            </div>
                                            <div className="flight-time">
                                                <div className="time">
                                                    <span className="label">Departure:</span>
                                                    <span>{new Date(flight.departure_time).toLocaleString()}</span>
                                                </div>
                                                <div className="time">
                                                    <span className="label">Arrival:</span>
                                                    <span>{new Date(flight.arrival_time).toLocaleString()}</span>
                                                </div>
                                            </div>
                                            <div className="flight-footer">
                                                <span className="flight-price">₹{flight.price.toFixed(2)}</span>
                                                <span className="flight-seats">{flight.available_seats} seats left</span>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
                
                <div className="booking-form-container">
                    <h3>Passenger Details</h3>
                    <form className="booking-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="passengerName"
                                    value={bookingDetails.passengerName}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="Enter your full name"
                                />
                            </div>
                            <div className="form-group">
                                <label>Age</label>
                                <input
                                    type="number"
                                    name="passengerAge"
                                    value={bookingDetails.passengerAge}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="Enter your age"
                                    min="1"
                                    max="120"
                                />
                            </div>
                        </div>
                        
                        <div className="form-group">
                            <label>Aadhar Number</label>
                            <input
                                type="text"
                                name="passengerAadhar"
                                value={bookingDetails.passengerAadhar}
                                onChange={handleInputChange}
                                required
                                placeholder="Enter Aadhar number"
                            />
                        </div>
                        
                        <div className="form-group">
                            <label>Address</label>
                            <textarea
                                name="passengerAddress"
                                value={bookingDetails.passengerAddress}
                                onChange={handleInputChange}
                                required
                                placeholder="Enter your address"
                                rows="3"
                            />
                        </div>
                        
                        <div className="form-row">
                            <div className="form-group">
                                <label>Mobile Number</label>
                                <input
                                    type="tel"
                                    name="passengerMobile"
                                    value={bookingDetails.passengerMobile}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="Enter mobile number"
                                />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="passengerEmail"
                                    value={bookingDetails.passengerEmail}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="Enter email address"
                                />
                            </div>
                        </div>
                        
                        <div className="form-row">
                            <div className="form-group">
                                <label>From</label>
                                <input
                                    type="text"
                                    name="fromLocation"
                                    value={bookingDetails.fromLocation}
                                    onChange={handleInputChange}
                                    required
                                    readOnly
                                    className="read-only"
                                />
                            </div>
                            <div className="form-group">
                                <label>To</label>
                                <input
                                    type="text"
                                    name="toLocation"
                                    value={bookingDetails.toLocation}
                                    onChange={handleInputChange}
                                    required
                                    readOnly
                                    className="read-only"
                                />
                            </div>
                        </div>
                        
                        {selectedFlight && (
                            <div className="flight-summary">
                                <h4>Flight Summary</h4>
                                <div className="summary-content">
                                    <div className="summary-row">
                                        <span className="label">Airline:</span>
                                        <span>{selectedFlight.airline}</span>
                                    </div>
                                    <div className="summary-row">
                                        <span className="label">Flight Number:</span>
                                        <span>{selectedFlight.flight_number}</span>
                                    </div>
                                    <div className="summary-row">
                                        <span className="label">Departure:</span>
                                        <span>{new Date(selectedFlight.departure_time).toLocaleString()}</span>
                                    </div>
                                    <div className="summary-row">
                                        <span className="label">Arrival:</span>
                                        <span>{new Date(selectedFlight.arrival_time).toLocaleString()}</span>
                                    </div>
                                    <div className="summary-row price">
                                        <span className="label">Price:</span>
                                        <span>₹{selectedFlight.price.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        )}
                        
                        <button 
                            type="button"
                            onClick={handleBookFlight} 
                            disabled={!selectedFlight || isLoading}
                            className={`book-button ${!selectedFlight ? 'disabled' : ''}`}
                        >
                            {isLoading ? (
                                <>
                                    <span className="spinner"></span>
                                    Booking...
                                </>
                            ) : 'Book Now'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default FlightBookingForm;