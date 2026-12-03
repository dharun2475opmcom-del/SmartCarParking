
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    Navigate
} from "react-router-dom";

import Booking from "./Booking";
import BookedDetails from "./BookedDetails";
import Login from "./Login";
import Signup from "./Signup";

function App() {

    const [bookings, setBookings] = useState([]);
    const [myBookings, setMyBookings] = useState([]);

    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user"))
    );

    const API = "http://localhost:5000";

    // GET ALL BOOKINGS AND MY BOOKINGS
    const getBookings = async () => {
        try {
            const token = localStorage.getItem("token");

            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            const res1 = await axios.get(
                `${API}/bookings`,
                config
            );

            const res2 = await axios.get(
                `${API}/my-bookings`,
                config
            );

            setBookings(res1.data);
            setMyBookings(res2.data);

        } catch (error) {
            console.log("Loading error:", error.response || error);

            alert("Unable to load bookings. Please login again.");
        }
    };

    // LOAD BOOKINGS WHEN USER LOGS IN
    useEffect(() => {
        if (user) {
            getBookings();
        } else {
            setBookings([]);
            setMyBookings([]);
        }
    }, [user]);

    // ADD BOOKING
    const addBooking = async (newBooking) => {
        try {
            const token = localStorage.getItem("token");

            const res = await axios.post(
                `${API}/bookings`,
                newBooking,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setBookings((previous) => [
                ...previous,
                res.data
            ]);

            setMyBookings((previous) => [
                ...previous,
                res.data
            ]);

            return true;

        } catch (error) {
            console.log("Booking error:", error.response || error);

            alert(
                error.response?.data?.message ||
                "Booking could not be saved."
            );

            return false;
        }
    };

    // DELETE BOOKING
    const deleteBooking = async (id) => {
        try {
            const token = localStorage.getItem("token");

            const res = await axios.delete(
                `${API}/bookings/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setBookings((previous) =>
                previous.filter(
                    (booking) => booking._id !== id
                )
            );

            setMyBookings((previous) =>
                previous.filter(
                    (booking) => booking._id !== id
                )
            );

            alert(res.data.message);

        } catch (error) {
            console.log("Delete error:", error.response || error);

            alert(
                error.response?.data?.message ||
                "Unable to cancel booking."
            );
        }
    };

    // LOGOUT
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
        setBookings([]);
        setMyBookings([]);

        alert("Logged out successfully!");
    };

    return (
        <BrowserRouter>

            <div className="app-shell">

                <header className="topbar">

                    <Link to="/" className="brand">
                        <span className="brand-icon">P</span>
                        <span>
                            Smart<span className="brand-light">Park</span>
                        </span>
                    </Link>

                    <nav>

                        {user ? (
                            <>
                                <Link to="/">Book a Slot</Link>

                                <Link to="/bookings">My Bookings</Link>

                                <span>Welcome, {user.name}</span>

                                <button onClick={logout}>
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login">Login</Link>

                                <Link to="/signup">Sign Up</Link>
                            </>
                        )}

                    </nav>

                </header>

                <main>

                    <Routes>

                        {/* LOGIN PAGE */}
                        <Route
                            path="/login"
                            element={
                                user
                                    ? <Navigate to="/" />
                                    : <Login setUser={setUser} />
                            }
                        />

                        {/* SIGNUP PAGE */}
                        <Route
                            path="/signup"
                            element={
                                user
                                    ? <Navigate to="/" />
                                    : <Signup />
                            }
                        />

                        {/* BOOKING PAGE */}
                        <Route
                            path="/"
                            element={
                                user ? (
                                    <Booking
                                        bookings={bookings}
                                        addBooking={addBooking}
                                    />
                                ) : (
                                    <Navigate to="/login" />
                                )
                            }
                        />

                        {/* MY BOOKINGS PAGE */}
                        <Route
                            path="/bookings"
                            element={
                                user ? (
                                    <BookedDetails
                                        bookings={myBookings}
                                        deleteBooking={deleteBooking}
                                    />
                                ) : (
                                    <Navigate to="/login" />
                                )
                            }
                        />

                    </Routes>

                </main>

                <footer>
                    SmartPark · Simple and convenient parking
                </footer>

            </div>

        </BrowserRouter>
    );
}

export default App;
