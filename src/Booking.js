
import React from "react";

function Booking({ bookings, addBooking }) {

    const slots = [
        'A-01', 'A-02', 'A-03', 'A-04', 'A-05',
        'A-06', 'A-07', 'A-08', 'A-09', 'A-10',
        'B-01', 'B-02', 'B-03', 'B-04', 'B-05',
        'B-06', 'B-07', 'B-08', 'B-09', 'B-10'
    ];

    const bookedSlots = bookings.map(
        (booking) => booking.slot
    );

    const handleBooking = async (slot) => {

        if (bookedSlots.includes(slot)) {
            alert("This slot is already booked.");
            return;
        }

        const newBooking = {
            slot: slot,
            name: JSON.parse(localStorage.getItem("user")).name,
            carNumber: "Not provided",
            startTime: "Not specified",
            endTime: "Not specified"
        };

        const result = await addBooking(newBooking);

        if (result) {
            alert(slot + " booked successfully!");
        }
    };

    return (
        <div>

            <h1>Welcome to SmartPark</h1>

            <h2>Select Your Parking Slot</h2>

            <p>
                Available Slots: {slots.length - bookings.length}
            </p>

            <p>
                Click an available slot to book it automatically.
            </p>

            <hr />

            <h3>ENTRANCE / EXIT</h3>

            {slots.map((slot) => {

                const isBooked = bookedSlots.includes(slot);

                return (
                    <button
                        key={slot}
                        type="button"
                        disabled={isBooked}
                        onClick={() => handleBooking(slot)}
                    >
                        {slot} - {isBooked ? "Booked" : "Available"}
                    </button>
                );
            })}

        </div>
    );
}

export default Booking;
