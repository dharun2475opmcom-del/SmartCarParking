
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const Booking = require('./models/Booking');
const User = require('./models/user');
const auth = require('./middleware/auth');

const app = express();

app.use(cors());
app.use(express.json());


// SIGN UP
app.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Please enter all details'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const oldUser = await User.findOne({
            email: normalizedEmail
        });

        if (oldUser) {
            return res.status(400).json({
                message: 'Email already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email: normalizedEmail,
            password: hashedPassword
        });

        await user.save();

        res.json({
            message: 'Signup successful'
        });

    } catch (error) {
        console.log(error);

        if (error.code === 11000) {
            return res.status(400).json({
                message: 'Email already exists'
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
});


// LOGIN
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Please enter email and password'
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }
});


// GET ALL BOOKINGS
// USED TO CHECK WHICH PARKING SLOTS ARE OCCUPIED
app.get('/bookings', auth, async (req, res) => {
    try {
        const bookings = await Booking.find();

        res.json(bookings);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }
});


// GET MY BOOKINGS
app.get('/my-bookings', auth, async (req, res) => {
    try {
        const bookings = await Booking.find({
            user: req.userId
        });

        res.json(bookings);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }
});


// ADD BOOKING
app.post('/bookings', auth, async (req, res) => {
    try {
        const {
            slot,
            name,
            carNumber,
            startTime,
            endTime
        } = req.body;

        if (!slot || !name || !carNumber || !startTime || !endTime) {
            return res.status(400).json({
                message: 'Booking details are missing'
            });
        }

        const booking = new Booking({
            slot,
            name,
            carNumber,
            startTime,
            endTime,
            user: req.userId
        });

        const result = await booking.save();

        res.status(201).json(result);

    } catch (error) {
        console.log(error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: 'This parking slot is already booked'
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
});


// DELETE MY BOOKING
app.delete('/bookings/:id', auth, async (req, res) => {
    try {
        const result = await Booking.findOneAndDelete({
            _id: req.params.id,
            user: req.userId
        });

        if (!result) {
            return res.status(404).json({
                message: 'Booking not found or does not belong to you'
            });
        }

        res.json({
            message: 'Booking cancelled successfully'
        });

    } catch (error) {
        console.log('Delete error:', error);

        res.status(500).json({
            message: error.message
        });
    }
});


// CONNECT DATABASE
mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log('MongoDB Connected Successfully');

        app.listen(5000, () => {
            console.log('Server running on port 5000');
        });
    })
    .catch(error => {
        console.log('MongoDB connection error:', error);
    });
