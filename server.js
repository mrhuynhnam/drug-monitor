// server.js
const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const dotenv = require('dotenv').config();
const morgan = require('morgan');
const connectMongo = require('./server/database/connect');
const PORT = process.env.PORT || 3100;

// ---------------------
// View engine
app.set('view engine', 'ejs');

// ---------------------
// Middleware
app.use(bodyParser.urlencoded({ extended: true })); // parse form data
app.use(bodyParser.json()); // parse JSON body
app.use(express.static('assets')); // static files
app.use(morgan('tiny')); // log requests

// ---------------------
// Connect to Database
connectMongo();

// ---------------------
// Routes
app.use('/', require('./server/routes/routes')); // main router

// ---------------------
// Catch 404 (Page Not Found)
app.use((req, res, next) => {
    const error = new Error("Page Not Found");
    error.status = 404;
    next(error);
});

// ---------------------
// General Error Handler
app.use((err, req, res, next) => {
    console.error('❌ Error caught:', err.stack);

    const status = err.status || 500;

    // API request → return JSON
    if (req.originalUrl.startsWith('/api') || req.xhr || (req.headers.accept && req.headers.accept.includes('json'))) {
        return res.status(status).json({
            error: true,
            message: err.message || 'Something went wrong!'
        });
    }

    // Web page → render error.ejs
    res.status(status).render('error', {
        title: 'Error Page',
        status: status,
        message: err.message || 'Unexpected server error!'
    });
});

// ---------------------
// Server Listen
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});