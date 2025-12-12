const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Enable CORS for all origins
app.use(express.json());

const students = [
  { id: 1, name: "John Chisale", score: 95 },
  { id: 2, name: "Brenda Chisi", score: 87 },
  { id: 3, name: "Christopher Kapira", score: 92 },
  { id: 4, name: "Daniel Chimaliro", score: 88 },
  { id: 5, name: "Patricia Kambalame", score: 91 },
  { id: 6, name: "Grace Mwale", score: 89 },
  { id: 7, name: "Joseph Banda", score: 94 },
  { id: 8, name: "Mary Phiri", score: 86 },
  { id: 9, name: "Peter Lungu", score: 90 },
  { id: 10, name: "Sarah Tembo", score: 93 },
];

app.get("/api/students", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  const paginatedStudents = students.slice(startIndex, endIndex);
  const totalPages = Math.ceil(students.length / limit);

  res.json({
    success: true,
    page: page,
    limit: limit,
    totalStudents: students.length,
    totalPages: totalPages,
    data: paginatedStudents,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Access students at http://localhost:${PORT}/api/students`);
});
