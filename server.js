const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// middleware
app.use(express.json());

// serve frontend
app.use(express.static(path.join(__dirname, "public")));

// Specific routes for public HTML files
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/login.html", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.get("/signup.html", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "signup.html"));
});

// routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/diamond", require("./routes/diamond"));
// test api
app.get("/api/test", (req, res) => {
  res.json({ message: "Diamond Inventory API Working 💎" });
});

// Catch-all for admin routes - redirect to admin dashboard
app.get("/admin*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "admin", "index.html"));
});

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));