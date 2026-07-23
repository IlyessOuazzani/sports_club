const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const hostname = '127.0.0.1';
const port = 3000;

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'rootroot',
  database: 'ESIEA'
});

app.post('/api/register', async (req, res) => {
  const { student_id, course_id } = req.body;
  try {
    await pool.query(
      'INSERT INTO registrations (student_id, course_id) VALUES (?, ?)',
      [student_id, course_id]
    );
    res.status(201).json({ message: 'Successfully registered for the course.' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ error: 'Student is already registered for this course.' });
    } else {
      res.status(500).json({ error: 'Database error occurred.' });
    }
  }
});

app.get('/api/students', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Students');
    res.json(rows);
  } catch (error) {
    if (error.code) {
      res.status(500).json({ error: 'Database error occurred.' });
    }
  }
});

app.get('/api/courses', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Courses');
    res.json(rows);
  } catch (error) {
    if (error.code) {
      res.status(500).json({ error: 'Database error occurred.' });
    }
  }
});

app.get('/api/students/:id/courses', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT c.id, c.title
       FROM courses c 
       JOIN registrations r ON c.id = r.course_id 
       WHERE r.student_id = ?`,
      [req.params.id]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch courses.' });
  }
});

app.delete('/api/students/:student_id/courses/:course_id', async (req, res) => {
  try {
    const [result] = await pool.query(
      'DELETE FROM registrations WHERE student_id = ? AND course_id = ?',
      [req.params.student_id, req.params.course_id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Registration not found.' });
    }
    res.json({ message: 'Course successfully dropped.' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to drop course.' });
  }
});

app.listen(port, hostname, () => {
    console.log(`Serveur en cours d'exÃ©cution sur http://${hostname}:${port}/`);
});