const express = require('express');
const cors = require('cors');
const authroutes = require("./routes/auth.routes.js");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/requests", require("./routes/bloodRequest.routes"));
app.use("/api/auth", authroutes);
app.use("/api/donations", require("./routes/donation.routes"));
app.use("/api/admin", require("./routes/admin.routes"));

module.exports = app;