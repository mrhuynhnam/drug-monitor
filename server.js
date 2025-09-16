const express = require('express'); // we installed express using npm previously
const app = express(); // assign express to the variable "app"
const bodyParser = require('body-parser'); // makes it easier to deal with request content
const dotenv = require('dotenv').config(); // use .env file
const morgan = require('morgan'); // logs HTTP requests for debugging
const connectMongo = require('./server/database/connect'); // connect.js file
const PORT = process.env.PORT || 3100; // port from env or default 3100

// ---- View engine ----
app.set('view engine', 'ejs'); // use EJS for views

// ---- Middleware ----
// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: true }));
// parse application/json
app.use(bodyParser.json());
// serve static files from assets folder
app.use(express.static('assets'));
// log HTTP requests
app.use(morgan('tiny'));

// ---- Database ----
connectMongo(); // connect to MongoDB

// ---- Routes ----
app.use('/', require('./server/routes/routes')); // load routes

// ---- Start server ----
app.listen(PORT, function() {
    console.log('listening on ' + PORT);
    console.log(`Welcome to the Drug Monitor App at http://localhost:${PORT}`);
});