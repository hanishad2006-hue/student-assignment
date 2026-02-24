const express = require("express");
const db = require("../backend/db");
const { authenticate } = require("../backend/middleware/authMiddleware");
const { evaluateAnswer } = require("../ai/evaluator");

const router = express.Router();

router.post("/create-assignment", authenticate, (req, res) => {
  const { title, subject, deadline, max_marks } = req.body;

  db.run(
    `INSERT INTO assignments (title, subject, department, created_by, deadline, max_marks)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [title, subject, req.user.department, req.user.id, deadline, max_marks],
    function () {
      res.json({ message: "Assignment created" });
    }
  );
});

router.post("/evaluate/:submission_id", authenticate, (req, res) => {
  const submissionId = req.params.submission_id;

  db.get(
    `SELECT submissions.*, assignments.max_marks 
     FROM submissions
     JOIN assignments ON submissions.assignment_id = assignments.id
     WHERE submissions.id = ?`,
    [submissionId],
    async (err, row) => {

      const result = await evaluateAnswer(row.content, row.max_marks);

      db.run(
        `UPDATE submissions SET marks = ?, feedback = ?
         WHERE id = ?`,
        [result.marks, result.feedback, submissionId],
        () => {
          res.json({ message: "Evaluated successfully" });
        }
      );
    }
  );
});

module.exports = router;
