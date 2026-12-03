import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Booking from './Booking';
import BookedDetails from './BookedDetails';

function App() {
    const [bookings, setBookings] = useState([]);

    const API = 'http://localhost:5000/bookings';

    
    const getBookings = async () => {
        try {
            const res = await axios.get(API);
            setBookings(res.data);
        }
        catch (error) {
            console.log(error);
            alert('Unable to load bookings. Start the JSON Server.');
        }
    };

    useEffect(() => {
        getBookings();
    }, []);

    
    const addBooking = async (newBooking) => {
        try {
            const res = await axios.post(API, newBooking);
            setBookings([...bookings, res.data]);
            return true;
        }
        catch (error) {
            console.log(error);
            alert('Booking could not be saved. Please try again.');
            return false;
        }
    };

    
    const deleteBooking = async (id) => {
        try {
            await axios.delete(`${API}/${id}`);
            setBookings(bookings.filter((booking) => booking.id !== id));
        }
        catch (error) {
            console.log(error);
            alert('Booking could not be cancelled. Please try again.');
        }
    };

    return (
        <BrowserRouter>
            <div className="app-shell">
                <header className="topbar">
                    <Link to="/" className="brand">
                        <span className="brand-icon">P</span>
                        <span>Smart<span className="brand-light">Park</span></span>
                    </Link>

                    <nav>
                        <Link to="/">Book a Slot</Link>
                        <Link to="/bookings">My Bookings</Link>
                    </nav>
                </header>

                <main>
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <Booking
                                    bookings={bookings}
                                    addBooking={addBooking}
                                />
                            }
                        />

                        <Route
                            path="/bookings"
                            element={
                                <BookedDetails
                                    bookings={bookings}
                                    deleteBooking={deleteBooking}
                                />
                            }
                        />
                    </Routes>
                </main>

                <footer>SmartPark · Simple and convenient parking</footer>
            </div>
        </BrowserRouter>
    );
}

export default App;
