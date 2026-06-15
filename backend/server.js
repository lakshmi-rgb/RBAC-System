require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api", require("./routes/userRoutes"));
app.use("/api", require("./routes/dashboardRoutes"));

// Test Route
app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

app.listen(process.env.PORT, () => {
  console.log("Server Running");
});