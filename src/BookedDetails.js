
import React from "react";
import { Link } from "react-router-dom";

function BookedDetails({ bookings, deleteBooking }) {

    return (
        <div>

            <h1>My Bookings</h1>

            <h3>Total Bookings: {bookings.length}</h3>

            <hr />

            {bookings.length === 0 ? (

                <div>
                    <h2>No Bookings Found</h2>

                    <p>You have not booked any parking slots yet.</p>

                    <Link to="/">
                        Book a Parking Slot
                    </Link>
                </div>

            ) : (

                <div>

                    {bookings.map((booking) => (

                        <div key={booking._id}>

                            <h2>Parking Slot: {booking.slot}</h2>

                            <p>Status: Booked</p>

                            <button
                                type="button"
                                onClick={() => {
                                    if (
                                        window.confirm(
                                            "Are you sure you want to cancel this booking?"
                                        )
                                    ) {
                                        deleteBooking(booking._id);
                                    }
                                }}
                            >
                                Cancel Booking
                            </button>

                            <hr />

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default BookedDetails;
