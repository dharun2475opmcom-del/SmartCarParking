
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
    }

});

module.exports = mongoose.model('Booking', bookingSchema);
