import React from 'react';
import { Link } from 'react-router-dom';

function BookedDetails({ bookings, deleteBooking }) {
    return (
        <div className="page-container">
            <div className="page-heading">
                <div>
                    <p className="eyebrow">YOUR PARKING INFORMATION</p>
                    <h1>Booked details</h1>
                    <p className="sub-heading">View and manage your parking reservations.</p>
                </div>
                <div className="slot-summary booking-count">
                    <strong>{bookings.length}</strong>
                    <span>Total bookings</span>
                </div>
            </div>

            {bookings.length === 0 ? (
                <div className="panel no-bookings">
                    <div className="empty-icon">P</div>
                    <h2>No bookings found</h2>
                    <p>You have not booked any parking slots yet.</p>
                    <Link to="/" className="back-button">Book a parking slot</Link>
                </div>
            ) : (
                <div className="booking-list">
                    {bookings.map((booking) => (
                        <div className="panel booking-card" key={booking.id}>
                            <div className="booking-card-top">
                                <div>
                                    <p className="eyebrow">PARKING SLOT</p>
                                    <h2>{booking.slot}</h2>
                                </div>
                                <span className="status-pill">Booked</span>
                            </div>

                            <div className="booking-information">
                                <div>
                                    <span>Customer name</span>
                                    <strong>{booking.name}</strong>
                                </div>
                                <div>
                                    <span>Car number</span>
                                    <strong>{booking.carNumber}</strong>
                                </div>
                                <div>
                                    <span>Start time</span>
                                    <strong>{booking.startTime}</strong>
                                </div>
                                <div>
                                    <span>End time</span>
                                    <strong>{booking.endTime}</strong>
                                </div>
                            </div>

                            <div className="booking-card-bottom">
                                <span>Booking ID: {booking.id}</span>
                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={() => {
                                        if (window.confirm('Are you sure you want to cancel this booking?')) {
                                            deleteBooking(booking.id);
                                        }
                                    }}
                                >
                                    Cancel booking
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default BookedDetails;
