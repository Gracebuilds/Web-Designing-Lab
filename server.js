
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Sample student data
let students = [
    { id: 1, name: "Rahul", course: "B.Tech" },
    { id: 2, name: "Priya", course: "BCA" }
];

// GET - Display all students
app.get("/students", (req, res) => {
    res.json(students);
});

// GET - Display student by ID
app.get("/students/:id", (req, res) => {
    const student = students.find(s => s.id === Number(req.params.id));

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
});

// POST - Add a new student
app.post("/students", (req, res) => {
    const newStudent = {
        id: Date.now(),
        name: req.body.name,
        course: req.body.course
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// PUT - Update a student
app.put("/students/:id", (req, res) => {
    const student = students.find(s => s.id === Number(req.params.id));

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    student.name = req.body.name;
    student.course = req.body.course;

    res.json(student);
});

// DELETE - Delete a student
app.delete("/students/:id", (req, res) => {
    const studentExists = students.some(s => s.id === Number(req.params.id));

    if (!studentExists) {
        return res.status(404).json({ message: "Student not found" });
    }

    students = students.filter(s => s.id !== Number(req.params.id));
    res.json({ message: "Student deleted successfully" });
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
