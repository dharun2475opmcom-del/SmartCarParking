import React, { useState } from 'react';

function Booking({ bookings, addBooking }) {
    const slots = [
        'A-01', 'A-02', 'A-03', 'A-04', 'A-05',
        'A-06', 'A-07', 'A-08', 'A-09', 'A-10',
        'B-01', 'B-02', 'B-03', 'B-04', 'B-05',
        'B-06', 'B-07', 'B-08', 'B-09', 'B-10'
    ];

    const [selectedSlot, setSelectedSlot] = useState('');
    const [name, setName] = useState('');
    const [carNumber, setCarNumber] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');

    // Check whether the selected slot is already booked
    const bookedSlots = bookings.map((booking) => booking.slot);

    async function handleSubmit(e) {
        e.preventDefault();

        if (startTime >= endTime) {
            alert('End time must be later than start time.');
            return;
        }

        if (bookedSlots.includes(selectedSlot)) {
            alert('This parking slot is already booked. Please select another slot.');
            return;
        }

        const newBooking = {
            slot: selectedSlot,
            name: name,
            carNumber: carNumber.toUpperCase(),
            startTime: startTime,
            endTime: endTime
        };

        const result = await addBooking(newBooking);

        if (result) {
            alert('Parking Slot Booked Successfully!');
            setSelectedSlot('');
            setName('');
            setCarNumber('');
            setStartTime('');
            setEndTime('');
        }
    }

    return (
        <div className="page-container">
            <div className="page-heading">
                <div>
                    <p className="eyebrow">WELCOME TO SMARTPARK</p>
                    <h1>Find your parking spot</h1>
                    <p className="sub-heading">Select an available slot and reserve your parking space.</p>
                </div>
                <div className="slot-summary">
                    <strong>{slots.length - bookings.length}</strong>
                    <span>Slots available</span>
                </div>
            </div>

            <div className="booking-layout">
                <section className="panel parking-panel">
                    <div className="panel-heading">
                        <div>
                            <h2>Choose a parking slot</h2>
                            <p>Select any green slot to continue</p>
                        </div>
                        <div className="legend">
                            <span><i className="legend-dot available-dot"></i> Available</span>
                            <span><i className="legend-dot booked-dot"></i> Booked</span>
                        </div>
                    </div>

                    <div className="parking-entry">ENTRANCE / EXIT</div>

                    <div className="slot-grid">
                        {slots.map((slot) => {
                            const isBooked = bookedSlots.includes(slot);
                            const isSelected = selectedSlot === slot;

                            return (
                                <button
                                    type="button"
                                    key={slot}
                                    className={`parking-slot ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
                                    disabled={isBooked}
                                    onClick={() => setSelectedSlot(slot)}
                                >
                                    <span className="car-symbol">{isBooked ? '×' : 'P'}</span>
                                    <span>{slot}</span>
                                    <small>{isBooked ? 'Booked' : 'Available'}</small>
                                </button>
                            );
                        })}
                    </div>
                </section>

                <section className="panel form-panel">
                    <div className="form-title-icon">＋</div>
                    <h2>Booking details</h2>
                    <p className="form-description">Enter your details to confirm the selected slot.</p>

                    {selectedSlot === '' ? (
                        <div className="empty-selection">
                            <div className="empty-icon">P</div>
                            <h3>No slot selected</h3>
                            <p>Please select an available parking slot from the left.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div className="selected-slot-label">
                                <span>Selected parking slot</span>
                                <strong>{selectedSlot}</strong>
                            </div>

                            <label>Your name</label>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />

                            <label>Car registration number</label>
                            <input
                                type="text"
                                placeholder="e.g. TN 38 AB 1234"
                                value={carNumber}
                                onChange={(e) => setCarNumber(e.target.value)}
                                required
                            />

                            <div className="time-fields">
                                <div>
                                    <label>Start time</label>
                                    <input
                                        type="time"
                                        value={startTime}
                                        onChange={(e) => setStartTime(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label>End time</label>
                                    <input
                                        type="time"
                                        value={endTime}
                                        onChange={(e) => setEndTime(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <button type="submit" className="confirm-button">
                                Confirm Booking <span>→</span>
                            </button>
                            <button
                                type="button"
                                className="clear-button"
                                onClick={() => setSelectedSlot('')}
                            >
                                Choose another slot
                            </button>
                        </form>
                    )}
                </section>
            </div>
        </div>
    );
}

export default Booking;
