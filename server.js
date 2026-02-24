const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("../routes/auth");
const studentRoutes = require("../routes/student");
const professorRoutes = require("../routes/professor");
const hodRoutes = require("../routes/hod");

const app = express();

app.use(cors());
app.use(express.json());

// Serve frontend static files from ../public
app.use(express.static(path.join(__dirname, "..", "public")));

// Serve index.html for root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

app.use("/auth", authRoutes);
app.use("/student", studentRoutes);
app.use("/professor", professorRoutes);
app.use("/hod", hodRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});