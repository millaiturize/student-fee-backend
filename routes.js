const express = require("express");
const router = express.Router();
const db = require("./database");

// Get students
router.get("/students", (req, res) => {
db.query("SELECT * FROM students", (err, result) => {
if (err) return res.status(500).send(err);
res.json(result);
});
});

// Add student
router.post("/add-student", (req, res) => {
const { name, className, total_fee } = req.body;

const query =
"INSERT INTO students (student_name, class, total_fee, balance) VALUES (?, ?, ?, ?)";

db.query(query, [name, className, total_fee, total_fee], (err, result) => {
if (err) return res.status(500).send(err);
res.json({ message: "Student added" });
});
});

// Pay fee
router.post("/pay", (req, res) => {
const { student_id, amount } = req.body;

const query =
"UPDATE students SET balance = balance - ? WHERE id = ?";

db.query(query, [amount, student_id], (err, result) => {
if (err) return res.status(500).send(err);
res.json({ message: "Payment successful" });
});
});

module.exports = router;
