const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../backend/db");
const { SECRET } = require("../backend/middleware/authMiddleware");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, password, role, department } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  db.run(
    `INSERT INTO users (name, email, password, role, department)
     VALUES (?, ?, ?, ?, ?)`,
    [name, email, hashedPassword, role, department],
    function (err) {
      if (err) return res.status(400).json({ error: "Email exists" });
      res.json({ message: "Registered successfully" });
    }
  );
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.get(
    `SELECT * FROM users WHERE email = ?`,
    [email],
    async (err, user) => {
      if (!user) return res.status(401).json({ error: "Invalid credentials" });

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) return res.status(401).json({ error: "Invalid credentials" });

      const token = jwt.sign(
        { id: user.id, role: user.role, department: user.department },
        SECRET
      );

      res.json({ token, role: user.role });
    }
  );
});

module.exports = router;
