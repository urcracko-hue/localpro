const express = require("express");
const connectDB = require("./config/db");
const app = express();

connectDB();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Local Freelancer Platform API running");
});

module.exports = app;
