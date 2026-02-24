const express = require("express");
const db = require("../backend/db");
const { authenticate } = require("../backend/middleware/authMiddleware");

const router = express.Router();

router.get("/assignments", authenticate, (req, res) => {
  db.all(
    `SELECT * FROM assignments WHERE department = ?`,
    [req.user.department],
    (err, rows) => {
      res.json(rows);
    }
  );
});

router.post("/submit", authenticate, (req, res) => {
  const { assignment_id, content } = req.body;

  db.run(
    `INSERT INTO submissions (student_id, assignment_id, content, marks, feedback)
     VALUES (?, ?, ?, 0, 'Pending')`,
    [req.user.id, assignment_id, content],
    function () {
      res.json({ message: "Submitted successfully" });
    }
  );
});

router.get("/results", authenticate, (req, res) => {
  db.all(
    `SELECT * FROM submissions WHERE student_id = ?`,
    [req.user.id],
    (err, rows) => {
      res.json(rows);
    }
  );
});

module.exports = router;