require("dotenv").config();

// Database (must come AFTER dotenv)
require("./database/connection");

// Routes
const saveData = require("./routes/saveDataRoute");
const getData = require("./routes/getDataRoute");
const getWards = require("./routes/getWardRoute");
const getDistricts = require("./routes/getDistrictRoute");

// Libraries
const express = require("express");
const cors = require("cors");
const status = require("express-status-monitor");

// App init
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(status());

// Routes
app.use("/data", saveData, getData);
app.use("/map", getWards, getDistricts);

// Server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
