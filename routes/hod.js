const express = require("express");
const db = require("../backend/db");
const { authenticate } = require("../backend/middleware/authMiddleware");

const router = express.Router();

router.get("/analytics", authenticate, (req, res) => {
  db.all(
    `
    SELECT assignments.subject, AVG(submissions.marks) as avg_marks
    FROM submissions
    JOIN assignments ON submissions.assignment_id = assignments.id
    WHERE assignments.department = ?
    GROUP BY assignments.subject
    `,
    [req.user.department],
    (err, rows) => {
      res.json(rows);
    }
  );
});

module.exports = router;