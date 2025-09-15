const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const dotenv = require("dotenv").config();
const morgan = require("morgan");
const connectMongo = require("./server/database/connect");
const PORT = process.env.PORT || 3100;

app.set("view engine", "ejs");

app.use(express.json()); // parse application/json
app.use(express.urlencoded({ extended: true })); // parse form application/x-www-form-urlencoded

// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: true }));

// parse application/json (bổ sung cho fetch API)
app.use(bodyParser.json());
// hoặc: app.use(express.json());

// serve static files
app.use(express.static("assets"));

// log requests
app.use(morgan("tiny"));

// connect to Database
connectMongo();

// load routes
app.use("/", require("./server/routes/routes"));

app.listen(PORT, function() {
    console.log("listening on " + PORT);
    console.log(`Welcome to the Drug Monitor App at http://localhost:${PORT}`);
});