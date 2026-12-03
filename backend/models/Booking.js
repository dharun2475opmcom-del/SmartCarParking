
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({

    slot: {
        type: String,
        required: true,
        unique: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    name: {
        type: String,
        required: true
    },

    carNumber: {
        type: String,
        required: true
    },

    startTime: {
        type: String,
        required: true
    },

    endTime: {
        type: String,
        required: true
    }

});

module.exports = mongoose.model('Booking', bookingSchema);
