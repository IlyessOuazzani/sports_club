const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const verifyToken = require('../middleware/auth');
require('dotenv').config();

const SALT_ROUNDS = 10;

// CREATE
router.post('/register', async (req, res) => {
    const { name, email, password, date_of_birth } = req.body;

    if (!name || !email || !password || !date_of_birth) {
        return res.status(400).json({ message: 'Name, email, password, and date of birth are required.' });
    }

    try {
        const [existing] = await db.query(
            'SELECT id FROM users WHERE name = ? OR email = ?',
            [name, email]
        );

        if (existing.length > 0) {
            return res.status(409).json({ message: 'Name or email already in use.' });
        }

        // Never store plain-text passwords - hash before saving
        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

        const [result] = await db.query(
            'INSERT INTO Users (name, email, password_hash, date_of_birth) VALUES (?, ?, ?, ?)',
            [name, email, passwordHash, date_of_birth]
        );

        res.status(201).json({ message: 'User registered successfully.', userId: result.insertId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error during registration.' });
    }
});

// READ
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    try {
        const [rows] = await db.query(
            'SELECT * FROM Users WHERE email = ?',
            [email]
        );

        if (rows.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        const user = rows[0];
        
        const match = await bcrypt.compare(password, user.password_hash);

        if (!match) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        const [favRows] = await db.query(
            `SELECT s.title 
             FROM Sports s 
             JOIN Favorites f ON s.id = f.sport_id 
             WHERE f.user_id = ?`,
            [user.id]
        );
        
        const favoriteSports = favRows.map(row => row.title.toLowerCase());

        const token = jwt.sign(
            { id: user.id, name: user.name },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
        );

        res.json({
            message: 'Login successful.',
            token,
            user: { 
                id: user.id, 
                name: user.name, 
                email: user.email, 
                date_of_birth: user.date_of_birth,
                favoriteSports: favoriteSports
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error during login.' });
    }
});

// UPDATE
router.put('/users/:id/update', async (req, res) => {
    const { name, email, date_of_birth } = req.body;
    try {
        const [result] = await db.query(
            'UPDATE Users SET name = ?, email = ?, date_of_birth = ? WHERE id = ?',
            [name, email, date_of_birth, req.params.id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'User not found.' });
        }
        res.json({ message: 'User updated.' });
    } catch (error) {
        res.status(500).json({ error });
    }
});

// UPDATE PASSWORD
router.put('/users/:user_id/password', async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    
    try {
        const [rows] = await db.query('SELECT password_hash FROM Users WHERE id = ?', [req.params.user_id]);
        if (rows.length === 0) return res.status(404).json({ error: 'User not found.' });

        const user = rows[0];

        const match = await bcrypt.compare(currentPassword, user.password_hash);
        if (!match) {
            return res.status(401).json({ error });
        }

        const newHashedPassword = await bcrypt.hash(newPassword, 10);

        await db.query('UPDATE Users SET password_hash = ? WHERE id = ?', [newHashedPassword, req.params.user_id]);
        
        res.json({ message: 'Password changed.' });
    } catch (error) {
        res.status(500).json({ error });
    }
});

// DELETE
router.delete('/users/:id/delete', async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM Users WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'User not found.' });
        }
        res.json({ message: 'User deleted.' });
    } catch (error) {
        res.status(500).json({ error });
    }
});

// LOGOUT
// JWT is stateless, so there's no server-side session to destroy.
// This endpoint exists mainly for symmetry / future token-blacklist logic;
// the real logout step happens on the client (discarding the stored token).
router.post('/logout', verifyToken, (req, res) => {
    res.json({ message: 'Logout successful. Please discard your token on the client.' });
});

// GET USER
router.get('/users/:user_id', verifyToken, async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM users WHERE id = ?',
            [req.user.id]
        );
        if (rows.length === 0) {
            return res.status(404).json({ message: 'User not found.' });
        }
        res.json({ user: rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// Get all users
router.get('/users', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Users');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error });
    }
});

module.exports = router;