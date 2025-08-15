const express = require("express");
const cors = require('cors');
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const authRoutes = require("./Routes/authroutes"); // ✅ Import your auth route
require('dotenv').config();

const app = express();
// ✅ CORS Middleware (Add this here)
app.use(cors({
  origin: 'http://localhost:5173',  // Your frontend Vite URL
  credentials: true
}));
app.use(express.json()); // To parse JSON requests

// ✅ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// ✅ Use auth routes
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API Running");
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
