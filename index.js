const express = require('express');
const dotenv = require('dotenv');

const connectToDatabase = require('./config/database');
const userRoutes = require('./routes/user');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// cookie parser importing and using
const cookieParser = require("cookie-parser");
app.use(cookieParser());

// middleware
app.use(express.json());

// routes
app.get('/', (_req, res) => {
    res.send('AuthApp API is running');
});
app.use('/api/v1/users', userRoutes);

// start server only after DB connects
connectToDatabase()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server listening on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Failed to start server:', err);
        process.exit(1);
    });
