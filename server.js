
require("dotenv").config();

const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT || 3306),
    waitForConnections: true,
    connectionLimit: 10
});

// Test database connection
async function startServer() {
    try {
        await pool.query("SELECT 1");
        console.log("MySQL Connected Successfully!");

        app.listen(3000, () => {
            console.log("Server running at http://localhost:3000");
        });
    } catch (error) {
        console.error("Database connection failed:", error.message);
    }
}

// Register student
app.post("/register", async (req, res) => {
    try {
        const { name, email, course } = req.body;

        await pool.execute(
            "INSERT INTO students (name, email, course) VALUES (?, ?, ?)",
            [name, email, course]
        );

        res.json({ message: "Student registered successfully!" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Registration failed." });
    }
});

// Display students
app.get("/students", async (req, res) => {
    try {
        const [students] = await pool.query(
            "SELECT * FROM students ORDER BY id DESC"
        );

        res.json(students);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Unable to fetch students." });
    }
});

startServer();
